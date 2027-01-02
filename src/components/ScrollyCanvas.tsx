import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { DEFAULT_FRAME_FILTER } from "@/lib/frame-filter";
import { Overlay } from "./Overlay";

const TOTAL_FRAMES = 60;

function getFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
  return `/images/sequence/frame_${String(clamped).padStart(3, "0")}.webp`;
}

interface ScrollyCanvasProps {
  onExploreWork: () => void;
  onContact?: () => void;
}

export function ScrollyCanvas({ onExploreWork, onContact }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const filter = DEFAULT_FRAME_FILTER;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndexMotion = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const targetImg = imagesRef.current[frameIndex] ?? imagesRef.current[0];
    if (!targetImg || !targetImg.complete || targetImg.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    const targetWidth = Math.floor(width * dpr);
    const targetHeight = Math.floor(height * dpr);
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, width, height);

    // Responsive object-fit: cover math with portrait-aware vertical alignment
    const imgRatio = targetImg.naturalWidth / targetImg.naturalHeight;
    const canvasRatio = width / height;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) * 0.28;
    } else if (canvasRatio < 0.85) {
      // Portrait mobile framing: showcase face cleanly in the upper stage above mobile text cards
      drawHeight = Math.min(height * 0.62, Math.max(width * 1.2, height * 0.54));
      drawWidth = drawHeight * imgRatio;
      offsetX = (width - drawWidth) * 0.5;
      offsetY = Math.max(52, height * 0.06);
    } else {
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) * 0.5;
    }

    ctx.drawImage(targetImg, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Preload all 60 WebP frames in useEffect to prevent flickering during scroll
  useEffect(() => {
    let cancelled = false;
    let count = 0;

    const loadFrame = (index: number, onFirstReady?: () => void) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(index);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[index] = img;
        count += 1;
        setLoadedCount(count);
        if (index === 0 || index === currentFrameRef.current) {
          drawFrame(currentFrameRef.current);
          onFirstReady?.();
        }
      };
      img.onerror = () => {
        if (cancelled) return;
        count += 1;
        setLoadedCount(count);
      };
    };

    loadFrame(0, () => {
      for (let i = 1; i < TOTAL_FRAMES; i += 1) {
        loadFrame(i);
      }
    });

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawFrame]);

  // Redraw canvas cleanly on viewport resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [drawFrame]);

  // Scrub frame index smoothly via Framer Motion scroll progress
  useMotionValueEvent(frameIndexMotion, "change", (latest) => {
    const nextIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(latest)));
    if (nextIndex === currentFrameRef.current) return;
    currentFrameRef.current = nextIndex;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(nextIndex);
    });
  });

  const canvasFilterCss = `saturate(${filter.saturation}%) contrast(${filter.contrast}%) brightness(${filter.brightness}%) blur(${filter.blur}px)`;
  const blurBleedScale = 1 + filter.blur * 0.004;

  return (
    <section
      ref={containerRef}
      id="home"
      aria-label="Interactive scrollytelling introduction"
      className="relative h-[500vh] w-full bg-[#121212]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className="block h-full w-full transition-[filter,transform] duration-200 ease-out will-change-[filter,transform]"
          style={{
            filter: canvasFilterCss,
            transform: `scale(${blurBleedScale})`,
          }}
          aria-label="Devesh Ambekar animated portrait sequence"
        />

        {/* Color-matching page wash overlay (harmonizes frame colors with #121212 dark theme) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: filter.tintOpacity / 100,
            background:
              filter.preset === "violet"
                ? "radial-gradient(circle at 50% 42%, rgba(139, 92, 246, 0.36), rgba(18, 18, 18, 0.92) 78%)"
                : "radial-gradient(circle at 50% 42%, rgba(18, 18, 18, 0.25), #121212 85%)",
          }}
        />

        {/* Seamless dark edge blending & corner fade matching #121212 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 84% 78% at 50% 43%, transparent 50%, rgba(18, 18, 18, 0.58) 80%, #121212 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 96% 94%, #121212 0%, rgba(18, 18, 18, 0.85) 7%, transparent 16%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121212]/90 via-[#121212]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#121212] via-[#121212]/90 to-transparent md:h-44 md:via-[#121212]/70"
        />

        {/* Subtle editorial film grain */}
        <div aria-hidden="true" className="film-grain-overlay opacity-45" />

        {/* Parallax Typography */}
        <Overlay
          scrollYProgress={scrollYProgress}
          loadedCount={loadedCount}
          totalFrames={TOTAL_FRAMES}
          onExploreWork={onExploreWork}
          onContact={onContact}
        />
      </div>
    </section>
  );
}
