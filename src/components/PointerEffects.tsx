import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  interactive: boolean;
}

const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];
const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, .glass-card";

function isInteractiveTarget(target: EventTarget | null): boolean {
  return target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
}

export function PointerEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const springX = useSpring(rawX, { stiffness: 460, damping: 32, mass: 0.3 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 32, mass: 0.3 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mq = window.matchMedia?.("(pointer: fine)");
    const isFine = mq?.matches ?? false;
    setFinePointer(isFine);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      if (!cursorVisible) setCursorVisible(true);

      setHoverInteractive(isInteractiveTarget(event.target));
    };

    const onPointerDown = (event: PointerEvent) => {
      setPressed(true);
      const interactive = isInteractiveTarget(event.target);
      const id = Date.now() + Math.random();
      setBursts((prev) => [
        ...prev.slice(-5),
        { id, x: event.clientX, y: event.clientY, interactive },
      ]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 540);
    };

    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => setCursorVisible(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [prefersReducedMotion, cursorVisible, rawX, rawY]);

  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {/* Desktop Fine-Pointer Spring Ring Follower */}
      {finePointer && cursorVisible && (
        <motion.div
          style={{ x: springX, y: springY }}
          animate={{
            scale: pressed ? 0.76 : hoverInteractive ? 1.45 : 1,
            opacity: cursorVisible ? 1 : 0,
          }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="fixed left-0 top-0 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-violet-400/50 bg-violet-400/[0.06] shadow-[0_0_20px_rgba(167,139,250,0.2)] backdrop-blur-[1px]"
        />
      )}

      {/* Tactile Click & Tap Shockwave + Radial Micro-Sparks */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            {/* Expanding Shockwave Ring */}
            <motion.span
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: burst.interactive ? 2.1 : 1.6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className={`block h-9 w-9 rounded-full border ${
                burst.interactive ? "border-violet-300/80" : "border-white/40"
              }`}
            />

            {/* 6 Radial Sparks */}
            {SPARK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = burst.interactive ? 26 : 18;
              const tx = Math.cos(rad) * dist;
              const ty = Math.sin(rad) * dist;
              const sparkColor = burst.interactive
                ? idx % 2 === 0
                  ? "bg-violet-300"
                  : "bg-amber-300"
                : "bg-zinc-300";

              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 0.9 }}
                  animate={{ x: tx, y: ty, scale: 0.2, opacity: 0 }}
                  transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full ${sparkColor}`}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
