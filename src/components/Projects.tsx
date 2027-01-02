import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Globe,
  Mic,
  Monitor,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { handleCardSpotlight } from "@/lib/spotlight";
import shramsetuCover from "@/assets/projects/shramsetu-cover.jpg";
import shramsetuHomeScreen from "@/assets/projects/screens/shramsetu-home.png";
import shramsetuWorkersScreen from "@/assets/projects/screens/shramsetu-workers.png";
import shramsetuAdminScreen from "@/assets/projects/screens/shramsetu-admin.png";
import farmbridgeMarketScreen from "@/assets/projects/screens/farmbridge-market.png";
import farmbridgeFarmerScreen from "@/assets/projects/screens/farmbridge-farmer.png";
import farmbridgeAdminScreen from "@/assets/projects/screens/farmbridge-admin.png";

export interface ScreenShot {
  label: string;
  src: string;
}

export interface LiveDeployment {
  label: string;
  url: string;
  tag: string;
}

type ProjectCategoryFilter = "all" | "fullstack" | "ai" | "mobile";

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  role: string;
  subtitle: string;
  year: string;
  posterTag: string;
  filterKeys: Exclude<ProjectCategoryFilter, "all">[];
  bullets: string[];
  tags: string[];
  proof?: string;
  repoUrl: string;
  liveDeployments?: LiveDeployment[];
  screens?: ScreenShot[];
}

const FILTER_TABS: { key: ProjectCategoryFilter; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Full-Stack & Cloud" },
  { key: "ai", label: "AI & Automation" },
  { key: "mobile", label: "Mobile & Product" },
];

const caseStudies: ProjectCaseStudy[] = [
  {
    id: "drs",
    number: "01",
    name: "Deep Root Studios",
    role: "Technical Project Lead & Full-Stack Developer",
    subtitle: "Integrated Commerce Website & Internal CRM",
    year: "07/2025 – Present",
    posterTag: "LIVE PRODUCTION · VERCEL + SHOPIFY",
    filterKeys: ["fullstack"],
    bullets: [
      "Deployed deeprootstudios.in on Vercel with background Shopify & Razorpay API integration for on-domain checkout and managed SEO via Google Search Console.",
      "Built an internal CRM & operations tracker with formula-driven automation, email attribution, and validation rules for lead, contributor, and QA tracking.",
    ],
    tags: ["Vercel", "Shopify API", "Razorpay", "CRM", "SEO"],
    proof: "deeprootstudios.in · Live",
    repoUrl: "https://github.com/DEVESHAMBEKAR/deeprootstudios",
    liveDeployments: [
      {
        label: "deeprootstudios.in",
        url: "https://deeprootstudios.in",
        tag: "LIVE · COMMERCE",
      },
      {
        label: "DRS Internal CRM",
        url: "https://drs-crm-woad.vercel.app",
        tag: "LIVE · OPS CRM",
      },
    ],
  },
  {
    id: "shramsetu",
    number: "02",
    name: "Shram Setu",
    role: "Software Developer",
    subtitle: "Cooperative Gig Worker Marketplace",
    year: "05/2026 – Present",
    posterTag: "SUPABASE RLS · MULTI-ROLE APP",
    filterKeys: ["fullstack", "ai", "mobile"],
    bullets: [
      "Built a multi-role marketplace using Supabase (Auth, Storage, Row-Level Security) with real-time booking sync across customer, worker, and admin modules.",
      "Applied repository-based architecture to decouple UI components from backend availability and job-status workflows.",
    ],
    tags: ["Supabase", "PostgreSQL", "RLS", "Repository Pattern"],
    proof: "201 / 201 automated tests passed",
    repoUrl: "https://github.com/DEVESHAMBEKAR/ShramSetu",
    screens: [
      { label: "Marketplace Home", src: shramsetuHomeScreen },
      { label: "Worker Discovery", src: shramsetuWorkersScreen },
      { label: "Admin Console", src: shramsetuAdminScreen },
    ],
  },
  {
    id: "jarvis",
    number: "03",
    name: "JARVIS",
    role: "AI & Software Developer",
    subtitle: "Voice-Based Home Automation System",
    year: "10/2026 – 11/2026",
    posterTag: "VOICE AI · INTENT PARSING",
    filterKeys: ["ai"],
    bullets: [
      "Built a hands-free voice automation system using speech-to-text command recognition and intent parsing for low-latency device on/off control.",
      "Designed modular voice-processing and control layers with real-time validation and error handling for easy appliance expansion.",
    ],
    tags: ["Voice AI", "Speech-to-Text", "Intent Parsing", "Automation"],
    repoUrl: "https://github.com/DEVESHAMBEKAR",
  },
  {
    id: "farmbridge",
    number: "04",
    name: "FarmBridge",
    role: "Project Owner / Product Architect",
    subtitle: "Smart Agricultural Marketplace",
    year: "08/2025 – 11/2025",
    posterTag: "FLUTTER · RIVERPOD + GOROUTER",
    filterKeys: ["mobile"],
    bullets: [
      "Designed retail and B2B workflows for product listings, bulk tenders, price negotiation, and GPS-tracked logistics dispatch.",
      "Architected navigation and state management using Flutter, Riverpod, and GoRouter with farmer/admin verification flows.",
    ],
    tags: ["Flutter", "Riverpod", "GoRouter", "Product Architecture"],
    repoUrl: "https://github.com/DEVESHAMBEKAR/FarmBridge",
    screens: [
      { label: "Produce Market", src: farmbridgeMarketScreen },
      { label: "Farmer Dashboard", src: farmbridgeFarmerScreen },
      { label: "Logistics Admin", src: farmbridgeAdminScreen },
    ],
  },
];

function PosterTemplateVisual({ project }: { project: ProjectCaseStudy }) {
  // Deep Root Studios: Geometric Monochrome Live Deployment Browser Poster
  if (project.id === "drs" && project.liveDeployments) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#18181b,#0e0e10)] p-4 pt-12">
        <div className="relative flex-1 overflow-hidden rounded-xl border border-white/15 bg-[#121212] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-500" />
              <span className="h-2 w-2 rounded-full bg-zinc-400" />
            </div>
            <span className="truncate rounded-md bg-black/50 px-2.5 py-0.5 font-mono text-[8.5px] text-zinc-400">
              deeprootstudios.in
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[8px] text-zinc-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-100" />
              LIVE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 p-3">
            {project.liveDeployments.map((dep) => (
              <div
                key={dep.url}
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 transition-colors group-hover:border-white/25"
              >
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold text-white">{dep.label}</div>
                  <div className="truncate font-mono text-[8.5px] text-zinc-400">
                    {dep.url.replace("https://", "")}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[7.5px] text-zinc-200">
                  {dep.tag}
                </span>
              </div>
            ))}
            <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[8px] text-zinc-400">
              <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-1.5">
                SHOPIFY API
              </div>
              <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-1.5">
                RAZORPAY
              </div>
              <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-1.5">
                CRM + SEO
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Shram Setu: Monochrome backdrop + 3 fanned UI screens
  if (project.id === "shramsetu" && project.screens) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0e0e11]">
        <img
          src={shramsetuCover}
          width={1536}
          height={1024}
          loading="lazy"
          alt="Shram Setu cooperative service network"
          className="h-full w-full object-cover opacity-30 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/45 to-[#121212]/75" />

        <div className="absolute inset-0 flex items-center justify-center gap-3 px-4 pt-8 sm:gap-5">
          {project.screens.map((screen, i) => (
            <div
              key={screen.label}
              className={`relative w-[27%] max-w-[125px] overflow-hidden rounded-xl border border-white/20 bg-[#0b0b0d] shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
                i === 0 ? "fan-left" : i === 1 ? "fan-center z-10 border-white/40" : "fan-right"
              }`}
            >
              <div className="aspect-[9/16] w-full overflow-hidden">
                <img
                  src={screen.src}
                  alt={screen.label}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // JARVIS: Minimalist Monochrome Geometric Voice AI Pipeline Poster
  if (project.id === "jarvis") {
    return (
      <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.08),transparent_62%),linear-gradient(145deg,#18181b,#0d0d0f)] p-5 pt-14">
        <svg
          viewBox="0 0 400 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-70 transition-transform duration-700 group-hover:scale-105"
          aria-hidden="true"
        >
          <circle
            cx="200"
            cy="92"
            r="52"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="4 4"
          />
          <circle
            cx="200"
            cy="92"
            r="32"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.28)"
          />
          <path
            d="M20,92 Q70,56 120,92 T200,92 T280,92 T380,92"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.4"
          />
          <path
            d="M20,92 Q85,125 145,92 T260,92 T380,92"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-black/70 px-3.5 py-2.5 font-mono text-[9.5px] text-zinc-200 backdrop-blur-md">
          <span className="inline-flex items-center gap-2">
            <Mic className="h-3.5 w-3.5 text-zinc-300" />
            STT → INTENT → RELAY
          </span>
          <span className="text-zinc-400">LOW-LATENCY</span>
        </div>
      </div>
    );
  }

  // FarmBridge: 3 real Flutter mobile UI screens
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_45%_25%,rgba(255,255,255,0.07),transparent_62%),linear-gradient(145deg,#161618,#0d0d0f)] px-4 pt-10">
      <div className="flex w-full items-center justify-center gap-2.5 sm:gap-4">
        {project.screens?.map((screen, i) => (
          <div
            key={screen.label}
            className={`relative w-[28%] max-w-[120px] overflow-hidden rounded-xl border border-white/15 bg-[#0a0c0b] shadow-[0_18px_45px_rgba(0,0,0,0.85)] ${
              i === 0
                ? "fan-left opacity-90"
                : i === 1
                  ? "fan-center z-10 border-white/40"
                  : "fan-right opacity-90"
            }`}
          >
            <div className="aspect-[9/16] w-full overflow-hidden">
              <img
                src={screen.src}
                alt={screen.label}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121212] to-transparent" />
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>("all");
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [activeLiveIdx, setActiveLiveIdx] = useState(0);

  const visibleProjects =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((p) => p.filterKeys.includes(activeFilter));

  function openProject(project: ProjectCaseStudy) {
    setActiveProject(project);
    setActiveScreenIdx(0);
    setActiveLiveIdx(0);
    history.replaceState(null, "", `#project-${project.id}`);
  }

  function closeProject() {
    setActiveProject(null);
    if (location.hash.startsWith("#project-")) {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
    }
  }

  function moveProject(direction: -1 | 1) {
    if (!activeProject) return;
    const currentIndex = caseStudies.findIndex((p) => p.id === activeProject.id);
    const next = caseStudies[(currentIndex + direction + caseStudies.length) % caseStudies.length];
    if (next) openProject(next);
  }

  return (
    <section
      id="projects"
      className="relative z-20 border-t border-white/[0.08] bg-[#121212] py-24 sm:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
              <span className="h-px w-6 bg-zinc-400" />
              Selected Work · 2025—2026
            </span>
            <h2
              id="projects-heading"
              className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl"
            >
              Projects <span className="text-zinc-500">showcase.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">
              Production web deployments, multi-role Supabase systems, Voice AI automation, and
              mobile architectures — filter by domain or inspect each build.
            </p>
          </div>

          <span className="font-mono text-xs tabular-nums text-zinc-400">
            0{visibleProjects.length} <span className="text-zinc-600">/ 04</span>
          </span>
        </motion.div>

        {/* Filterable Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-5"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.key)}
                className={`rounded-full border px-4 py-1.5 font-mono text-[10.5px] tracking-wider uppercase transition-all ${
                  active
                    ? "border-white bg-white font-semibold text-[#121212]"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Geometric Monochrome Case Studies Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              onMouseMove={handleCardSpotlight}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card group flex flex-col overflow-hidden rounded-2xl hover:border-white/25"
            >
              {/* Visual Poster */}
              <button
                type="button"
                onClick={() => openProject(project)}
                aria-label={`Open ${project.name} case study`}
                className="relative aspect-[16/10] min-h-[230px] w-full overflow-hidden border-b border-white/[0.08] text-left focus-visible:outline-none"
              >
                <PosterTemplateVisual project={project} />

                <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-zinc-200 backdrop-blur-md">
                  {project.number} · {project.posterTag}
                </div>

                <span className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 font-mono text-[9px] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  {project.liveDeployments
                    ? "Live Preview"
                    : project.screens
                      ? "Inspect Screens"
                      : "Details"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-zinc-400 uppercase">
                      {project.role}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-zinc-500">
                      {project.year}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {project.name} —{" "}
                      <span className="font-medium text-zinc-300">{project.subtitle}</span>
                    </h3>
                  </div>

                  {project.proof && (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[9px] text-zinc-200">
                      <Check className="h-3 w-3" />
                      {project.proof}
                    </span>
                  )}

                  <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5 pb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>

                      {project.liveDeployments?.[0] && (
                        <a
                          href={project.liveDeployments[0].url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-200 transition-colors hover:text-white"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          deeprootstudios.in
                          <ExternalLink className="h-3 w-3 opacity-70" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:text-zinc-300"
                    >
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study, UI Screens & Live Deployment Preview Modal */}
      <Dialog
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) closeProject();
        }}
      >
        <DialogContent className="project-dialog !w-[calc(100%-20px)] !max-w-none border-white/15 bg-[#141416]/98 p-4 text-zinc-100 backdrop-blur-2xl sm:!w-[min(860px,calc(100%-32px))] sm:p-6">
          <DialogHeader>
            <DialogDescription className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
              {activeProject?.role} <span>·</span> {activeProject?.year}
            </DialogDescription>
            <DialogTitle className="mt-1 flex flex-wrap items-center gap-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {activeProject?.name} — {activeProject?.subtitle}
            </DialogTitle>
          </DialogHeader>

          {activeProject && (
            <div className="space-y-5">
              {(activeProject.screens || activeProject.liveDeployments) && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0c0d11]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    {activeProject.screens && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 inline-flex items-center gap-1 font-mono text-[9px] text-zinc-400">
                          <Smartphone className="h-3 w-3 text-zinc-300" /> UI SCREENS:
                        </span>
                        {activeProject.screens.map((scr, idx) => (
                          <button
                            key={scr.label}
                            type="button"
                            onClick={() => setActiveScreenIdx(idx)}
                            className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                              activeScreenIdx === idx
                                ? "bg-white text-[#121212]"
                                : "bg-white/[0.04] text-zinc-400 hover:text-white"
                            }`}
                          >
                            {scr.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeProject.liveDeployments && (
                      <div className="flex w-full flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="mr-1 inline-flex items-center gap-1 font-mono text-[9px] text-zinc-400">
                            <Monitor className="h-3 w-3 text-zinc-300" /> LIVE APPS:
                          </span>
                          {activeProject.liveDeployments.map((dep, idx) => (
                            <button
                              key={dep.url}
                              type="button"
                              onClick={() => setActiveLiveIdx(idx)}
                              className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                activeLiveIdx === idx
                                  ? "bg-white text-[#121212]"
                                  : "bg-white/[0.04] text-zinc-400 hover:text-white"
                              }`}
                            >
                              {dep.label}
                            </button>
                          ))}
                        </div>

                        {activeProject.liveDeployments[activeLiveIdx] && (
                          <a
                            href={activeProject.liveDeployments[activeLiveIdx].url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-200 hover:underline"
                          >
                            Open Live Tab <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {activeProject.screens && activeProject.screens[activeScreenIdx] && (
                    <div className="relative flex max-h-[260px] items-center justify-center overflow-hidden p-3 sm:max-h-[380px] sm:p-4">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeProject.screens[activeScreenIdx].src}
                          src={activeProject.screens[activeScreenIdx].src}
                          alt={activeProject.screens[activeScreenIdx].label}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.25}
                          onDragEnd={(_, info) => {
                            const screens = activeProject.screens;
                            if (!screens || screens.length < 2) return;
                            if (info.offset.x < -45) {
                              setActiveScreenIdx((i) => (i + 1) % screens.length);
                            } else if (info.offset.x > 45) {
                              setActiveScreenIdx((i) => (i - 1 + screens.length) % screens.length);
                            }
                          }}
                          initial={{ opacity: 0, scale: 0.96, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96, y: -6 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="max-h-[235px] w-auto cursor-grab rounded-lg border border-white/15 object-contain shadow-[0_20px_50px_rgba(0,0,0,0.85)] active:cursor-grabbing sm:max-h-[340px]"
                        />
                      </AnimatePresence>
                      <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[8.5px] tracking-wider text-zinc-500">
                        DRAG / SWIPE
                      </span>
                    </div>
                  )}

                  {activeProject.liveDeployments &&
                    activeProject.liveDeployments[activeLiveIdx] && (
                      <div className="relative h-[230px] w-full bg-[#121212] sm:h-[340px]">
                        <iframe
                          key={activeProject.liveDeployments[activeLiveIdx].url}
                          src={activeProject.liveDeployments[activeLiveIdx].url}
                          title={activeProject.liveDeployments[activeLiveIdx].label}
                          className="h-full w-full border-0"
                          loading="lazy"
                        />
                      </div>
                    )}
                </div>
              )}

              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                {activeProject.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <Check size={14} className="mt-1 shrink-0 text-zinc-200" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div>
                <div className="dialog-stack-label">BUILT WITH</div>
                <div className="dialog-tags">
                  {activeProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="dialog-footer">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="dialog-github"
                  >
                    <Github size={16} /> GitHub Repo <ArrowUpRight size={14} />
                  </a>
                  {activeProject.liveDeployments?.[activeLiveIdx] && (
                    <a
                      href={activeProject.liveDeployments[activeLiveIdx].url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-200 hover:underline"
                    >
                      <Globe size={15} /> Visit Live Deployment <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                <div className="dialog-pagination">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Previous project"
                    onClick={() => moveProject(-1)}
                  >
                    <ArrowRight className="rotate-180" size={15} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Next project"
                    onClick={() => moveProject(1)}
                  >
                    <ArrowRight size={15} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
