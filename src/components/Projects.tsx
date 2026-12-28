import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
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
import thrivesphereCover from "@/assets/projects/thrivesphere-cover-noir.png";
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

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  role: string;
  category: string;
  year: string;
  posterTag: string;
  description: string;
  details: string;
  tags: string[];
  highlights: string[];
  proof?: string;
  featured?: boolean;
  repoUrl: string;
  liveDeployments?: LiveDeployment[];
  screens?: ScreenShot[];
}

const caseStudies: ProjectCaseStudy[] = [
  {
    id: "shramsetu",
    number: "01",
    name: "SHRAMSETU",
    role: "Software Developer",
    category: "Cooperative Gig Worker Marketplace",
    year: "05/2026 — Present",
    posterTag: "MOBILE ECOSYSTEM · POSTER 01",
    description:
      "Multi-role cooperative marketplace connecting customers, verified skilled workers, and federation administrators with real-time booking sync and FairMatch AI.",
    details:
      "Integrated Supabase authentication, PostgreSQL database operations, storage, and Row-Level Security across customer, worker, and administrator modules. Built worker availability & job-status workflows using repository-based architecture, backed by our Zenodo-published FairMatch recommendation paper.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "RLS", "FairMatch AI"],
    highlights: [
      "Multi-role customer, worker & admin modules",
      "Supabase Auth, Storage & Row-Level Security",
      "Real-time booking & job-status sync",
      "Repository-based clean architecture",
      "Explainable FairMatch worker ranking",
      "Zenodo Research Publication (09/11/2026)",
    ],
    proof: "201 / 201 automated tests passed",
    featured: true,
    repoUrl: "https://github.com/DEVESHAMBEKAR/ShramSetu",
    screens: [
      { label: "Citizen Marketplace Home", src: shramsetuHomeScreen },
      { label: "Verified Worker Discovery", src: shramsetuWorkersScreen },
      { label: "Co-op Admin Console", src: shramsetuAdminScreen },
    ],
  },
  {
    id: "drs",
    number: "02",
    name: "DEEP ROOT STUDIOS",
    role: "Co-Founder & Full-Stack Engineer",
    category: "AI Data Operations & Live Web Suite",
    year: "06/2025 — Present",
    posterTag: "LIVE DEPLOYMENTS · 3 VERCEL APPS",
    description:
      "Live production web suite spanning the Deep Root Studios agency site, Next.js 15 AI Operations Management Portal (CRM), and DRS E-Commerce storefront.",
    details:
      "Co-founded Deep Root Studios to deliver AI data collection, annotation, and automation workflows. Shipped three live Vercel deployments: the corporate portal (deeprootstudios.vercel.app), internal Next.js 15 + Supabase operations CRM (drs-crm-woad.vercel.app), and interactive Vite e-commerce showcase (drs-lilac.vercel.app).",
    tags: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Tailwind CSS"],
    highlights: [
      "Live AI data collection agency portal",
      "Next.js 15 + Supabase AI Ops CRM",
      "Dataset QA & client discovery workflows",
      "E-commerce storefront with Vite & React",
    ],
    featured: false,
    repoUrl: "https://github.com/DEVESHAMBEKAR/deeprootstudios",
    liveDeployments: [
      {
        label: "Deep Root Studios Portal",
        url: "https://deeprootstudios.vercel.app",
        tag: "LIVE · AGENCY",
      },
      {
        label: "DRS AI Ops CRM",
        url: "https://drs-crm-woad.vercel.app",
        tag: "LIVE · NEXT 15",
      },
      {
        label: "DRS Ambience Store",
        url: "https://drs-lilac.vercel.app",
        tag: "LIVE · E-COM",
      },
    ],
  },
  {
    id: "farmbridge",
    number: "03",
    name: "FARMBRIDGE",
    role: "Project Owner / Product Architect",
    category: "Smart Agricultural Marketplace",
    year: "08/2025 — 11/2025",
    posterTag: "MOBILE SCREENS · POSTER 03",
    description:
      "Digital agricultural marketplace connecting farmers with retail consumers and B2B bulk buyers through price negotiation, offer-counteroffer, and logistics flows.",
    details:
      "Designed separate retail and B2B purchasing workflows, product listing requirements, and dynamic offer-counteroffer negotiation. Architected navigation and state management with Flutter, Riverpod, and GoRouter alongside GPS logistics dispatch and Firebase backend rules.",
    tags: ["Flutter", "Riverpod", "GoRouter", "Firebase", "B2B + Retail"],
    highlights: [
      "Dual Retail & B2B bulk buyer workflows",
      "Price negotiation & counteroffer engine",
      "Flutter + Riverpod + GoRouter architecture",
      "Farmer verification & GPS logistics plan",
    ],
    repoUrl: "https://github.com/DEVESHAMBEKAR/FarmBridge",
    screens: [
      { label: "Fresh Produce Market", src: farmbridgeMarketScreen },
      { label: "Farmer Revenue Dashboard", src: farmbridgeFarmerScreen },
      { label: "Supply Chain Admin", src: farmbridgeAdminScreen },
    ],
  },
  {
    id: "jharkhand",
    number: "04",
    name: "JHARKHAND TOURISM",
    role: "Web Developer",
    category: "AI-Powered Tourism Platform (SIH 2025)",
    year: "10/2025 — 11/2025",
    posterTag: "PWA + AR/VR POSTER · POSTER 04",
    description:
      "Modern React PWA and Firebase tourism ecosystem integrating AI itinerary planning, multilingual chatbot support, AR/VR previews, and blockchain marketplace.",
    details:
      "Built to promote sustainable, inclusive, data-driven tourism in Jharkhand. Features AI-assisted itinerary generation, multilingual traveler support, immersive AR/VR destination previews, verified guide & homestay blockchain commerce, and live tourism authority analytics dashboards.",
    tags: ["React PWA", "Firebase", "AI Itinerary", "AR/VR", "Blockchain"],
    highlights: [
      "AI-powered personalized itinerary planner",
      "Multilingual travel assistant chatbot",
      "AR/VR destination preview experiences",
      "Verified tribal craft & homestay market",
    ],
    proof: "Smart India Hackathon 2025 Qualified",
    repoUrl: "https://github.com/DEVESHAMBEKAR",
  },
  {
    id: "thrivesphere",
    number: "05",
    name: "THRIVESPHERE",
    role: "Full-Stack Developer",
    category: "Mental Health & Wellness Web Platform",
    year: "2025",
    posterTag: "WELLNESS PLATFORM · POSTER 05",
    description:
      "Accessible web application centered on mental wellness, therapy discovery, and calm digital hygiene experiences.",
    details:
      "Built with responsive layouts, low-friction navigation, and soothing dark/editorial visual hierarchy to make mental health support resources easy to explore across desktop and mobile devices.",
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    highlights: [
      "Low-cognitive-load editorial UI",
      "Guided mindfulness & hygiene flows",
      "Therapist & resource discovery UI",
      "Responsive cross-device experience",
    ],
    repoUrl: "https://github.com/DEVESHAMBEKAR/ThriveSphere",
  },
];

function PosterTemplateVisual({ project }: { project: ProjectCaseStudy }) {
  // ShramSetu: Editorial cover + 3 real mobile UI screens fanned in a dark poster frame
  if (project.id === "shramsetu" && project.screens) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0c0d12]">
        <img
          src={shramsetuCover}
          width={1536}
          height={1024}
          loading="lazy"
          alt="ShramSetu cooperative network backdrop"
          className="h-full w-full object-cover opacity-35 transition-all duration-700 group-hover:scale-105 group-hover:opacity-45"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-[#121212]/70" />

        {/* Fanned Mobile UI Screen Poster Showcase */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 px-4 pt-8 sm:gap-5">
          {project.screens.map((screen, i) => (
            <div
              key={screen.label}
              className={`relative w-[27%] max-w-[138px] overflow-hidden rounded-xl border border-white/20 bg-[#0b0b0f] shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
                i === 0
                  ? "fan-left"
                  : i === 1
                    ? "fan-center z-10 border-violet-400/45"
                    : "fan-right"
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

  // Deep Root Studios: Live Vercel Deployment Browser Poster Template
  if (project.id === "drs" && project.liveDeployments) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(167,139,250,0.18),transparent_60%),linear-gradient(145deg,#171720,#0e0e13)] p-4 pt-12">
        <div className="relative flex-1 overflow-hidden rounded-xl border border-white/15 bg-[#121216] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          {/* Mock Browser Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <span className="truncate rounded-md bg-black/50 px-2.5 py-0.5 font-mono text-[8.5px] text-zinc-400">
              deeprootstudios.vercel.app
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[8px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LIVE
            </span>
          </div>

          {/* Poster Deployment Cards Inside Browser */}
          <div className="grid grid-cols-1 gap-2 p-3">
            {project.liveDeployments.map((dep) => (
              <div
                key={dep.url}
                className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 transition-colors group-hover:border-violet-400/30"
              >
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold text-white">{dep.label}</div>
                  <div className="truncate font-mono text-[8.5px] text-zinc-400">
                    {dep.url.replace("https://", "")}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[7.5px] text-emerald-300">
                  {dep.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // FarmBridge: 3 real Flutter mobile UI screens in dark glass frames
  if (project.id === "farmbridge" && project.screens) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_45%_25%,rgba(52,211,153,0.16),transparent_62%),linear-gradient(145deg,#131917,#0d0f0e)] px-4 pt-10">
        <div className="flex w-full items-center justify-center gap-2.5 sm:gap-4">
          {project.screens.map((screen, i) => (
            <div
              key={screen.label}
              className={`relative w-[28%] max-w-[120px] overflow-hidden rounded-xl border border-white/15 bg-[#0a0c0b] shadow-[0_18px_45px_rgba(0,0,0,0.85)] ${
                i === 0
                  ? "fan-left opacity-90"
                  : i === 1
                    ? "fan-center z-10 border-emerald-400/40"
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

  // Jharkhand Tourism: Editorial PWA + AR/VR Poster Template
  if (project.id === "jharkhand") {
    return (
      <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[radial-gradient(ellipse_at_60%_25%,rgba(245,158,11,0.2),transparent_60%),radial-gradient(ellipse_at_25%_80%,rgba(16,185,129,0.16),transparent_55%),linear-gradient(145deg,#181512,#0e0f12)] p-5 pt-14">
        <svg
          viewBox="0 0 400 220"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55 transition-transform duration-700 group-hover:scale-105"
          aria-hidden="true"
        >
          <path
            d="M0,175 Q95,115 190,155 T400,120"
            fill="none"
            stroke="rgba(251,191,36,0.45)"
            strokeWidth="1.5"
          />
          <path
            d="M0,195 Q120,145 230,175 T400,145"
            fill="none"
            stroke="rgba(52,211,153,0.38)"
            strokeWidth="1.2"
          />
          <circle
            cx="290"
            cy="75"
            r="34"
            fill="rgba(251,191,36,0.08)"
            stroke="rgba(251,191,36,0.3)"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-2">
          {[
            "AI Itinerary Planner",
            "Multilingual Chatbot",
            "AR/VR Previews",
            "Blockchain Crafts",
          ].map((feat) => (
            <div
              key={feat}
              className="rounded-lg border border-white/10 bg-black/55 px-2.5 py-2 font-mono text-[9px] text-amber-100/90 backdrop-blur-md"
            >
              ✦ {feat}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ThriveSphere: Nano Banana dark glass cover
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#121212]">
      <img
        src={thrivesphereCover}
        loading="lazy"
        alt="ThriveSphere dark glass spheres and calming waveform visualization"
        className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [activeLiveIdx, setActiveLiveIdx] = useState(0);
  const [modalTab, setModalTab] = useState<"posters" | "live">("posters");

  function openProject(project: ProjectCaseStudy) {
    setActiveProject(project);
    setActiveScreenIdx(0);
    setActiveLiveIdx(0);
    setModalTab(project.liveDeployments ? "live" : "posters");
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
              <span className="h-px w-6 bg-violet-400" />
              Project Posters &amp; Live Deployments · 2025—2026
            </span>
            <h2
              id="projects-heading"
              className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl"
            >
              Case <span className="text-violet-400">studies.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">
              Shipped platforms, mobile ecosystems, and live Vercel deployments — click any poster
              card to inspect full UI screens or preview live production apps.
            </p>
          </div>

          <span className="font-mono text-xs text-zinc-400">
            01 <span className="text-zinc-600">/ 05</span>
          </span>
        </motion.div>

        {/* Glass-Morphism Poster & Live Deployment Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {caseStudies.map((project, idx) => (
            <motion.article
              key={project.id}
              onMouseMove={handleCardSpotlight}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card group flex flex-col overflow-hidden rounded-2xl hover:border-violet-400/35 hover:shadow-[0_24px_80px_-20px_rgba(139,92,246,0.22)] ${
                project.featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.12fr_0.88fr]" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/0 to-transparent transition-all duration-500 group-hover:via-violet-400/60"
              />

              {/* Poster Template Stage */}
              <button
                type="button"
                onClick={() => openProject(project)}
                aria-label={`Open ${project.name} case study`}
                className={`relative w-full overflow-hidden border-b border-white/[0.07] text-left focus-visible:outline-none lg:border-b-0 ${
                  project.featured
                    ? "aspect-[16/10] min-h-[290px] lg:h-full lg:border-r lg:border-white/[0.07]"
                    : "aspect-[16/10] min-h-[240px]"
                }`}
              >
                <PosterTemplateVisual project={project} />

                <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-zinc-200 backdrop-blur-md">
                  {project.posterTag}
                </div>

                {project.featured && (
                  <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-950/70 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-violet-200 backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-violet-300" />
                    FEATURED BUILD
                  </div>
                )}

                <span className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 font-mono text-[9px] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  {project.liveDeployments
                    ? "Live Preview"
                    : project.screens
                      ? "Inspect Screens"
                      : "Open Poster"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-violet-300/90 uppercase">
                      {project.category} · {project.role}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">{project.year}</span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {project.name}
                    </h3>
                    {project.proof && (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] ${
                          project.id === "jharkhand"
                            ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                            : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                        {project.proof}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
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
                        Repo
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>

                      {project.liveDeployments?.[0] && (
                        <a
                          href={project.liveDeployments[0].url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300 transition-colors hover:text-emerald-200"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          Live Site
                          <ExternalLink className="h-3 w-3 opacity-70" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-violet-300 transition-colors hover:text-white"
                    >
                      {project.liveDeployments
                        ? "Live Preview & Details"
                        : project.screens
                          ? "UI Posters & Details"
                          : "View Case Study"}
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
        <DialogContent className="project-dialog !w-[calc(100%-20px)] !max-w-none border-white/15 bg-[#141418]/98 p-4 text-zinc-100 backdrop-blur-2xl sm:!w-[min(860px,calc(100%-32px))] sm:p-6">
          <DialogHeader>
            <DialogDescription className="font-mono text-[10px] tracking-[0.18em] text-violet-300 uppercase">
              {activeProject?.category} <span>·</span> {activeProject?.year}
            </DialogDescription>
            <DialogTitle className="mt-1 flex flex-wrap items-center gap-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {activeProject?.name}
              {activeProject?.liveDeployments && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-normal text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  LIVE DEPLOYMENT
                </span>
              )}
            </DialogTitle>
          </DialogHeader>

          {activeProject && (
            <div className="space-y-5">
              {/* Interactive Poster / UI Screen / Live Deployment Viewer */}
              {(activeProject.screens || activeProject.liveDeployments) && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0c0d11]">
                  {/* Mode / Selector Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    {activeProject.screens && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 inline-flex items-center gap-1 font-mono text-[9px] text-zinc-400">
                          <Smartphone className="h-3 w-3 text-violet-300" /> UI SCREENS:
                        </span>
                        {activeProject.screens.map((scr, idx) => (
                          <button
                            key={scr.label}
                            type="button"
                            onClick={() => setActiveScreenIdx(idx)}
                            className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                              activeScreenIdx === idx
                                ? "bg-violet-500/25 text-white ring-1 ring-violet-400/50"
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
                            <Monitor className="h-3 w-3 text-emerald-300" /> LIVE APPS:
                          </span>
                          {activeProject.liveDeployments.map((dep, idx) => (
                            <button
                              key={dep.url}
                              type="button"
                              onClick={() => {
                                setActiveLiveIdx(idx);
                                setModalTab("live");
                              }}
                              className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                modalTab === "live" && activeLiveIdx === idx
                                  ? "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40"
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
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300 hover:underline"
                          >
                            Open Live Tab <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Viewport Content with Horizontal Drag/Swipe Gesture */}
                  {activeProject.screens && activeProject.screens[activeScreenIdx] && (
                    <div className="relative flex max-h-[260px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(167,139,250,0.12),transparent_70%)] p-3 sm:max-h-[380px] sm:p-4">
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

              <p className="dialog-summary text-sm leading-relaxed text-zinc-300">
                {activeProject.details}
              </p>

              <div className="dialog-highlights">
                {activeProject.highlights.map((item) => (
                  <span key={item}>
                    <Check size={13} />
                    {item}
                  </span>
                ))}
              </div>

              <div>
                <div className="dialog-stack-label">BUILT WITH</div>
                <div className="dialog-tags">
                  {activeProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              {activeProject.proof && (
                <div className="dialog-proof">
                  <Layers size={16} />
                  <span>
                    <strong>{activeProject.proof}</strong>
                  </span>
                  <span>VERIFIED MILESTONE</span>
                </div>
              )}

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
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:underline"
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
