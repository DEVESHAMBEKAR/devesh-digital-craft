import { useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";
import { handleCardSpotlight } from "@/lib/spotlight";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  loadedCount: number;
  totalFrames: number;
  onExploreWork: () => void;
  onContact?: (() => void) | undefined;
}

export function Overlay({
  scrollYProgress,
  loadedCount,
  totalFrames,
  onExploreWork,
  onContact,
}: OverlayProps) {
  const [frameNum, setFrameNum] = useState(0);

  // Section 1 (0% -> ~24% scroll): Left-anchored on desktop, bottom-anchored on mobile (never covers face)
  const s1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.23], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.24], [0, -56]);

  // Section 2 (~25% -> ~56% scroll): Left-aligned side card
  const s2Opacity = useTransform(scrollYProgress, [0.22, 0.31, 0.48, 0.57], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.22, 0.35, 0.57], [48, 0, -48]);

  // Section 3 (~58% -> ~92% scroll): Right-aligned side card
  const s3Opacity = useTransform(scrollYProgress, [0.55, 0.65, 0.84, 0.94], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.55, 0.68, 0.94], [48, 0, -48]);

  // Scroll cue & HUD fade
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.05, 0.88, 0.98], [0.9, 1, 1, 0]);
  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.max(0, Math.min(totalFrames - 1, Math.round(latest * (totalFrames - 1))));
    if (idx !== frameNum) setFrameNum(idx);
  });

  const isPreloading = loadedCount < totalFrames;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-4 pb-5 pt-[72px] sm:px-10 sm:pb-7 sm:pt-20 lg:px-16">
      {/* Subtle Top HUD Telemetry */}
      <motion.div
        style={{ opacity: hudOpacity }}
        className="mx-auto flex w-full max-w-7xl items-center justify-between pt-1 font-mono text-[9.5px] tracking-[0.2em] text-zinc-400 uppercase sm:pt-2 sm:text-[10px]"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212]/65 px-2.5 py-1 backdrop-blur-md sm:px-3 sm:py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-200 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
          AI · FDE · SDE Roles
        </span>

        <span className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#121212]/65 px-3.5 py-1.5 tabular-nums backdrop-blur-md sm:inline-flex">
          <span className="text-zinc-500">SEQUENCE</span>
          <span className="text-zinc-200">
            {isPreloading
              ? `BUFFERING ${Math.round((loadedCount / totalFrames) * 100)}%`
              : `${String(frameNum).padStart(2, "0")} / ${String(totalFrames - 1)} · PUNE, IN`}
          </span>
        </span>
      </motion.div>

      {/* Scroll-Linked Narrative Stages — positioned in side/lower negative space so face stays clear */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end pb-10 md:items-center md:pb-0">
        {/* Section 1: 0% Scroll — Left side on desktop, lower edge on mobile */}
        <motion.div
          style={{ opacity: s1Opacity, y: s1Y }}
          className="absolute inset-x-0 bottom-7 mx-auto max-h-[54svh] w-full max-w-[440px] overflow-y-auto rounded-2xl border border-white/10 bg-[#121212]/80 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl md:inset-x-auto md:bottom-auto md:left-0 md:mx-0 md:max-h-none md:max-w-[355px] md:overflow-visible md:border-transparent md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none lg:max-w-[420px]"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/60 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-zinc-300 uppercase backdrop-blur-md sm:mb-3 sm:px-3 sm:text-[9.5px]">
            <Sparkles className="h-3 w-3 text-zinc-300" />
            Pune, Maharashtra · 9.3/10.0 CGPA
          </span>
          <h1 className="text-[1.7rem] font-semibold leading-[1.04] tracking-[-0.04em] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-[3.1rem] lg:leading-[0.98]">
            Devesh Suryakant <br />
            Ambekar<span className="text-zinc-400">.</span>
          </h1>
          <p className="mt-2 text-[11px] font-medium leading-snug tracking-tight text-zinc-200 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:mt-3 sm:text-sm">
            Computer Engineering Undergraduate (9.3/10.0 CGPA) | Technical Project Lead at Deep Root
            Studios
          </p>
          <p className="mt-2 text-[10.5px] leading-relaxed text-zinc-300/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-xs">
            Computer Engineering undergraduate at SPPU (9.3/10.0 CGPA) and Technical Project Lead at
            Deep Root Studios, bridging full-stack software development, AI data pipelines, and
            client-facing solution delivery. Skilled in Python, C++, React.js, Flutter, Supabase,
            and AWS; published researcher in explainable AI recommendations seeking AI Engineer,
            Forward Deployed Engineer, or Software Engineer roles.
          </p>

          <div className="pointer-events-auto mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-2.5">
            <motion.a
              href="/devesh-ambekar-resume.pdf"
              download="Devesh-Ambekar-Resume.pdf"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-[#121212] shadow-[0_10px_30px_rgba(255,255,255,0.14)] transition-colors hover:bg-zinc-200 sm:px-4 sm:py-2 sm:text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </motion.a>
            <motion.button
              type="button"
              onClick={onExploreWork}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121212]/75 px-3.5 py-2 text-[11px] font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/10 sm:px-4 sm:py-2 sm:text-xs"
            >
              View Projects
              <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.button>
            <motion.button
              type="button"
              onClick={onContact}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121212]/75 px-3.5 py-2 text-[11px] font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white sm:px-4 sm:py-2 sm:text-xs"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </motion.button>
          </div>
        </motion.div>

        {/* Section 2: ~30% Scroll — Left Aligned in side space */}
        <motion.div
          style={{ opacity: s2Opacity, y: s2Y }}
          onMouseMove={handleCardSpotlight}
          className="glass-card pointer-events-auto absolute inset-x-0 bottom-9 mx-auto w-full max-w-[420px] rounded-2xl p-4 shadow-[0_24px_80px_rgba(0,0,0,0.8)] md:inset-x-auto md:bottom-auto md:left-0 md:mx-0 md:max-w-[330px] md:p-6 lg:max-w-[375px]"
        >
          <span className="font-mono text-[9.5px] tracking-[0.2em] text-zinc-400 uppercase sm:text-[10px]">
            01 · AI Pipelines &amp; Full-Stack Systems
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:mt-2.5 sm:text-4xl sm:leading-[1.08]">
            I build production <span className="text-zinc-400">software.</span>
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:mt-3 sm:text-sm">
            Bridging AI data collection, Voice AI automation, and multi-role Supabase/AWS
            architectures with clean, testable React.js and Flutter interfaces.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
            {["Python & C++", "React.js & Flutter", "Supabase & AWS", "Voice AI"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] text-zinc-300 sm:text-[9.5px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Section 3: ~60% Scroll — Right Aligned in side space */}
        <motion.div
          style={{ opacity: s3Opacity, y: s3Y }}
          onMouseMove={handleCardSpotlight}
          className="glass-card pointer-events-auto absolute inset-x-0 bottom-9 mx-auto w-full max-w-[420px] rounded-2xl p-4 text-left shadow-[0_24px_80px_rgba(0,0,0,0.8)] md:inset-x-auto md:bottom-auto md:right-0 md:mx-0 md:max-w-[330px] md:p-6 md:text-right lg:max-w-[375px]"
        >
          <span className="font-mono text-[9.5px] tracking-[0.2em] text-zinc-400 uppercase sm:text-[10px]">
            02 · Deep Root Studios &amp; FDE Delivery
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:mt-2.5 sm:text-4xl sm:leading-[1.08]">
            Client specs to <span className="text-zinc-400">deployed systems.</span>
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:mt-3 sm:text-sm">
            Technical Project Lead at Deep Root Studios and Zenodo-published FairMatch researcher —
            delivering Vercel, Shopify, Razorpay, and CRM automation end to end.
          </p>
          <div className="mt-5 flex md:justify-end">
            <motion.button
              type="button"
              onClick={onExploreWork}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] tracking-wider text-white uppercase backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/15"
            >
              View Projects
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Center Scroll Cue */}
      <div className="relative mx-auto flex w-full max-w-7xl items-end justify-center">
        <motion.button
          type="button"
          style={{ opacity: cueOpacity }}
          whileHover={{ scale: 1.06, y: -1 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => window.scrollBy({ top: window.innerHeight * 1.15, behavior: "smooth" })}
          aria-label="Scroll to experience scrollytelling sequence"
          className="pointer-events-auto flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-zinc-400 uppercase transition-colors hover:text-zinc-200"
        >
          <span className="hidden sm:inline">Scroll to experience</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur-md">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-zinc-200" />
          </span>
        </motion.button>
      </div>

      {/* Vertical Progress Track with Live Frame Index & Kinetic Tick Marks */}
      <motion.div
        style={{ opacity: hudOpacity }}
        aria-hidden="true"
        className="fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 tabular-nums sm:flex"
      >
        <span className="font-mono text-[9px] text-zinc-200">
          {String(frameNum).padStart(2, "0")}
        </span>
        <div className="relative flex h-28 w-3 items-center justify-center">
          <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{ scaleY: progressScaleY, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-white via-zinc-300 to-zinc-500"
            />
          </div>
          <div className="pointer-events-none absolute inset-y-1 right-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((tick) => (
              <span key={tick} className="h-px w-1.5 bg-white/25" />
            ))}
          </div>
        </div>
        <span className="font-mono text-[9px] text-zinc-500">{String(totalFrames - 1)}</span>
      </motion.div>
    </div>
  );
}
