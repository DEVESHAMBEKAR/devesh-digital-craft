import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronUp,
  Code2,
  Copy,
  Download,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Rocket,
  Send,
  Terminal,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { handleCardSpotlight } from "@/lib/spotlight";
import { ScrollyCanvas } from "./ScrollyCanvas";
import { Projects } from "./Projects";
import { PointerEffects } from "./PointerEffects";

const navItems = [
  ["Intro", "home"],
  ["Projects", "projects"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devesh-ambekar-34b13b2a0/",
    Icon: Linkedin,
  },
  { label: "GitHub", href: "https://github.com/DEVESHAMBEKAR", Icon: Github },
  { label: "LeetCode", href: "https://leetcode.com/u/ThunderBeastTech/", Icon: Terminal },
  { label: "Email", href: "mailto:deveshambekar@outlook.com", Icon: Mail },
];

const strengths = [
  {
    number: "01",
    title: "AI Engineering & Data Pipelines",
    text: "End-to-end AI data collection, annotation, QA workflows, Voice AI automation, and explainable ranking research.",
    Icon: Rocket,
  },
  {
    number: "02",
    title: "Forward Deployed Engineering",
    text: "Client discovery, requirements scoping, rapid full-stack solution deployment, and stakeholder delivery.",
    Icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "Full-Stack & Cloud Architecture",
    text: "Production builds across Python, C++, React.js, Flutter, Supabase (Auth, RLS, Storage), and AWS.",
    Icon: Code2,
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    tags: ["C", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Full-Stack & Mobile",
    number: "02",
    tags: ["React.js", "React Native", "Flutter (Riverpod, GoRouter)", "HTML5", "CSS3"],
  },
  {
    title: "Backend, DB & Cloud",
    number: "03",
    tags: [
      "Supabase (Auth, RLS, Storage)",
      "Firebase",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "AWS (EC2, S3)",
      "Vercel",
      "Git",
      "Linux",
    ],
  },
  {
    title: "Data & Core CS",
    number: "04",
    tags: [
      "DSA",
      "OOP",
      "DBMS",
      "Repository Pattern",
      "Pandas",
      "NumPy",
      "Power BI",
      "Tableau",
      "Statistical Analysis",
    ],
  },
  {
    title: "Leadership & Business (FDE Edge)",
    number: "05",
    tags: [
      "Technical Project Leadership",
      "Client Discovery",
      "Requirements Scoping",
      "Solution Deployment",
      "QA",
      "CRM",
    ],
  },
];

const milestones = [
  {
    date: "06/2025 – Present",
    location: "Pune, Maharashtra",
    title: "Technical Project Lead – AI Data & Full-Stack Solutions",
    company: "Deep Root Studios",
    bullets: [
      "Led end-to-end AI data collection, annotation, and QA workflows, translating client requirements into technical specs and ML-ready datasets.",
      "Directed full-stack web and commerce deployments (Vercel, Shopify, Razorpay) alongside process automation and stakeholder delivery.",
    ],
    tags: ["AI Data Pipelines", "Vercel", "Shopify", "Razorpay", "QA"],
  },
  {
    date: "03/2026 – 04/2026",
    location: "Pune, Maharashtra",
    title: "Software & Technical Intern",
    company: "Rubicon",
    bullets: [
      "Completed structured technical assignments, algorithmic problem-solving, aptitude evaluations, and stakeholder communication modules aligned with industry delivery standards.",
    ],
    tags: ["Algorithms", "Technical Delivery", "Communication"],
  },
  {
    date: "05/2026 – 06/2026",
    location: "Campus",
    title: "Paytm Campus Ambassador",
    company: "Paytm",
    bullets: [
      "Drove campus outreach, product education, and student engagement for Paytm digital payment solutions.",
    ],
    tags: ["Campus Outreach", "Product Education", "Engagement"],
  },
];

const educationHistory = [
  {
    period: "Aug 2023 – Jul 2027",
    location: "Pune, Maharashtra",
    school: "Savitribai Phule Pune University (SPPU)",
    degree: "B.E. in Computer Engineering",
    score: "CGPA: 9.3/10.0",
    highlight: true,
  },
  {
    period: "2021 – 2023",
    location: "Basmath, India",
    school: "Cambridge Junior College",
    degree: "HSC, Computer Science",
    score: "Grade: A+",
    highlight: false,
  },
];

const certificates = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
  },
  { title: "Smart India Hackathon 2025 — Qualified", issuer: "Qualified" },
  { title: "Adobe India Hackathon", issuer: "Unstop" },
  { title: "Electronic Arts — Software Engineering Job Simulation", issuer: "Forage" },
  { title: "Hewlett Packard Enterprise — Software Engineering Job Simulation", issuer: "Forage" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#home"
      onClick={(event) => {
        event.preventDefault();
        scrollToSection("home");
      }}
      aria-label="Devesh Suryakant Ambekar — back to top"
      className="inline-flex shrink-0 items-center gap-2.5"
    >
      <span className="font-mono text-base font-medium text-white">
        DA<span className="text-zinc-400">.</span>
      </span>
      <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-zinc-400">
        DEVESH AMBEKAR
      </span>
      {!footer && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-zinc-200 shadow-[0_0_8px_rgba(255,255,255,0.6)]"
          aria-label="Available"
        />
      )}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  number,
  body,
}: {
  eyebrow: string;
  title: ReactNode;
  number: string;
  body?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end"
    >
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
          <span className="h-px w-6 bg-zinc-400" />
          {eyebrow}
        </span>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl sm:leading-[1.04]">
          {title}
        </h2>
        {body && <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">{body}</p>}
      </div>
      <span className="font-mono text-xs tabular-nums text-zinc-400">
        {number} <span className="text-zinc-600">/ 06</span>
      </span>
    </motion.div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setShowTop(window.scrollY > 680);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please check your message and try again.";
      toast.error(firstError);
      return;
    }
    setSending(true);
    const { name, email, subject, message } = parsed.data;
    const body = `Hi Devesh,\n\n${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:deveshambekar@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Your email app is opening with your message ready to send.");
    form.reset();
    setSending(false);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("deveshambekar@outlook.com");
      setCopied(true);
      toast.success("Email address copied.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:deveshambekar@outlook.com";
      toast.info("Your email app is opening.");
    }
  }

  return (
    <main className="min-h-screen bg-[#121212] text-zinc-100 selection:bg-white/20 selection:text-white">
      <PointerEffects />

      {/* Minimalist Monochrome Floating Glass Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#121212]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-[min(1220px,calc(100%-2.5rem))] items-center justify-between gap-6">
          <Wordmark />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(id);
                }}
                className={`relative py-1 text-xs font-medium transition-colors ${
                  activeSection === id ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {label}
                {activeSection === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-white"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/devesh-ambekar-resume.pdf"
              download="Devesh-Ambekar-Resume.pdf"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] text-zinc-200 transition-all hover:border-white/35 hover:bg-white/10 lg:inline-flex"
            >
              <Download className="h-3 w-3" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("contact");
              }}
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-100 transition-all hover:border-white/40 hover:bg-white/10 md:inline-flex"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Button
              variant="ghost"
              size="icon"
              className="border border-white/10 text-zinc-200 md:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            className="flex flex-col border-t border-white/[0.06] bg-[#121212]/95 px-6 pb-6 pt-3 backdrop-blur-2xl md:hidden"
            aria-label="Mobile navigation"
          >
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  scrollToSection(id);
                }}
                className={`flex items-center justify-between border-b border-white/[0.06] py-3.5 text-sm ${
                  activeSection === id ? "font-medium text-white" : "text-zinc-400"
                }`}
              >
                <span>{label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>
            ))}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="/devesh-ambekar-resume.pdf"
                download="Devesh-Ambekar-Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono text-xs text-zinc-100"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  scrollToSection("contact");
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#121212]"
              >
                Contact <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Component 1 & 2: 500vh Noir B&W Scrollytelling Canvas + Hero & Parallax Overlay */}
      <ScrollyCanvas
        onExploreWork={() => scrollToSection("projects")}
        onContact={() => scrollToSection("contact")}
      />

      {/* Component 3: Filterable Projects Showcase */}
      <Projects />

      {/* About & Core Strengths */}
      <section id="about" className="border-t border-white/[0.08] bg-[#121212] py-24 sm:py-32">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <SectionHeading
            eyebrow="Profile Summary"
            title={
              <>
                Engineering <span className="text-zinc-500">focus.</span>
              </>
            }
            number="02"
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="space-y-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-zinc-200 tabular-nums uppercase">
                9.3/10.0 CGPA · SPPU Computer Engineering
              </span>
              <h3 className="text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                Computer Engineering Undergraduate (9.3/10.0 CGPA) | Technical Project Lead at Deep
                Root Studios
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Computer Engineering undergraduate at SPPU (9.3/10.0 CGPA) and Technical Project
                Lead at Deep Root Studios, bridging full-stack software development, AI data
                pipelines, and client-facing solution delivery. Skilled in Python, C++, React.js,
                Flutter, Supabase, and AWS; published researcher in explainable AI recommendations
                seeking AI Engineer, Forward Deployed Engineer, or Software Engineer roles.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/devesh-ambekar-resume.pdf"
                  download="Devesh-Ambekar-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-[11px] font-semibold text-[#121212] transition-colors hover:bg-zinc-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
                <a
                  href="#skills"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("skills");
                  }}
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  View Skills Matrix <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            <div className="space-y-3">
              {strengths.map(({ number, title, text, Icon }, idx) => (
                <motion.article
                  key={number}
                  onMouseMove={handleCardSpotlight}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card group flex items-center gap-4 rounded-xl p-5 hover:border-white/25"
                >
                  <span className="font-mono text-[10px] text-zinc-500">{number}</span>
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{text}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid — 5 Clean Categories */}
      <section id="skills" className="border-t border-white/[0.08] bg-[#121212] py-24 sm:py-32">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <SectionHeading
            eyebrow="Skills Grid"
            title={
              <>
                Technical <span className="text-zinc-500">stack.</span>
              </>
            }
            number="03"
            body="Five focused capability pillars across AI data pipelines, full-stack systems, cloud infrastructure, core CS, and client delivery."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <motion.article
                key={group.number}
                onMouseMove={handleCardSpotlight}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-card rounded-2xl p-6 hover:border-white/25 ${
                  idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>{group.number}</span>
                  <Code2 className="h-4 w-4 text-zinc-300" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline & Education */}
      <section id="experience" className="border-t border-white/[0.08] bg-[#121212] py-24 sm:py-32">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <SectionHeading
            eyebrow="Experience & Academics"
            title={
              <>
                Experience <span className="text-zinc-500">timeline.</span>
              </>
            }
            number="04"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Experience Timeline (Exact Order: Deep Root Studios -> Rubicon -> Paytm) */}
            <div className="space-y-4">
              {milestones.map((item, index) => (
                <motion.article
                  key={item.company}
                  onMouseMove={handleCardSpotlight}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-zinc-300 tabular-nums uppercase">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          index === 0
                            ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                            : "border border-zinc-400"
                        }`}
                      />
                      {item.date} · {item.location}
                    </span>
                    <span className="text-zinc-500">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white sm:text-xl">
                    {item.company}{" "}
                    <span className="block font-normal text-zinc-400 sm:inline">
                      — {item.title}
                    </span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Education Stack + Publication & Certifications */}
            <div id="education" className="space-y-4">
              {educationHistory.map((edu, idx) => (
                <motion.article
                  key={edu.school}
                  onMouseMove={handleCardSpotlight}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`glass-card relative overflow-hidden rounded-2xl p-6 ${
                    edu.highlight ? "border-white/20" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.04] text-zinc-200">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] tracking-[0.16em] text-zinc-400 tabular-nums uppercase">
                          {edu.period} · {edu.location}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold text-white sm:text-lg">
                          {edu.school}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono text-[10px] font-medium text-white tabular-nums">
                      {edu.score}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-300">{edu.degree}</p>
                </motion.article>
              ))}

              {/* Publication Card (No trailing @) */}
              <motion.div
                onMouseMove={handleCardSpotlight}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-zinc-300 uppercase">
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-white" />
                    Publication · Zenodo
                  </span>
                  <span className="text-zinc-500 tabular-nums">09/11/2026</span>
                </div>
                <h3 className="text-sm font-semibold leading-snug text-white">
                  FairMatch: An Explainable and Fairness-Aware Worker Recommendation Framework for
                  Cooperative Service Marketplaces
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Zenodo (09/11/2026) — Research on explainable and fairness-aware worker
                  recommendations for cooperative service marketplaces.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Certificates & Languages */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <motion.div
              onMouseMove={handleCardSpotlight}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                <span className="inline-flex items-center gap-2">
                  <Award className="h-3.5 w-3.5 text-white" />
                  Certificates &amp; Hackathons
                </span>
                <span className="text-zinc-500 tabular-nums">05</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {certificates.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors hover:border-white/25"
                  >
                    <div className="text-xs font-semibold text-white">{cert.title}</div>
                    <div className="mt-1 font-mono text-[10px] text-zinc-400">{cert.issuer}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              onMouseMove={handleCardSpotlight}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                  Languages
                </span>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Multilingual communication across technical teams and client deployments.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Marathi", "Hindi", "English"].map((lang) => (
                  <span
                    key={lang}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-zinc-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Online Profiles & Domains */}
      <section id="profiles" className="border-t border-white/[0.08] bg-[#121212] py-20">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <SectionHeading
            eyebrow="Links & Profiles"
            title={
              <>
                Online <span className="text-zinc-500">presence.</span>
              </>
            }
            number="05"
          />

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {[
              {
                name: "LinkedIn (Devesh Ambekar)",
                label: "Professional profile & engineering updates",
                href: "https://www.linkedin.com/in/devesh-ambekar-34b13b2a0/",
                Icon: Linkedin,
                note: "CONNECT",
              },
              {
                name: "deveshambekar.in",
                label: "Personal portfolio & resume home",
                href: "https://deveshambekar.in",
                Icon: Globe,
                note: "PORTFOLIO",
              },
              {
                name: "deeprootstudios.in",
                label: "Deep Root Studios — commerce & AI data solutions",
                href: "https://deeprootstudios.in",
                Icon: Globe,
                note: "LIVE DEPLOYMENT",
              },
              {
                name: "GitHub (DEVESHAMBEKAR)",
                label: "Repositories, codebases & technical benchmarks",
                href: "https://github.com/DEVESHAMBEKAR",
                Icon: Github,
                note: "OPEN SOURCE",
              },
            ].map(({ name, label, href, Icon, note }, index) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 py-5 transition-all hover:bg-white/[0.02] hover:px-3"
              >
                <span className="w-8 font-mono text-[10px] text-zinc-500">0{index + 1}</span>
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-200">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block text-sm font-semibold text-white">{name}</strong>
                  <span className="block text-xs text-zinc-400">{label}</span>
                </div>
                <span className="hidden font-mono text-[10px] tracking-[0.16em] text-zinc-500 sm:block">
                  {note}
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/[0.08] bg-[#121212] py-24 sm:py-32">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <SectionHeading
            eyebrow="Get in touch"
            title={
              <>
                Let&apos;s build <span className="text-zinc-500">something.</span>
              </>
            }
            number="06"
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="space-y-6">
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Seeking AI Engineer, Forward Deployed Engineer (FDE), and Software Engineer (SDE)
                roles — available for engineering collaborations from Pune, Maharashtra, India.
              </p>

              <div className="space-y-3 border-t border-white/[0.08] pt-6">
                <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500">
                  DIRECT CONTACT
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:deveshambekar@outlook.com"
                    className="inline-flex items-center gap-2 text-base font-semibold text-white transition-colors hover:text-zinc-300"
                  >
                    deveshambekar@outlook.com
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={copyEmail}
                    className="h-7 rounded-full border border-white/10 bg-white/[0.04] px-3 font-mono text-[10px] text-zinc-300 hover:bg-white/10"
                  >
                    {copied ? (
                      <Check className="mr-1.5 h-3 w-3 text-white" />
                    ) : (
                      <Copy className="mr-1.5 h-3 w-3" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>

                <a
                  href="tel:+919975811244"
                  className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-zinc-300 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-zinc-400" />
                  +91 9975811244
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {socials.slice(0, 3).map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/40 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-zinc-300" /> Pune, Maharashtra, India
                </span>
              </div>
            </div>

            <form
              onSubmit={handleContact}
              onMouseMove={handleCardSpotlight}
              noValidate
              className="glass-card space-y-4 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-1 font-mono text-[10px] tracking-[0.18em] text-zinc-400">
                <span>01 / DIRECT MESSAGE</span>
                <MessageCircle className="h-4 w-4 text-zinc-300" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-2 text-xs font-medium text-zinc-300">
                  <span>Your name</span>
                  <Input
                    name="name"
                    autoComplete="name"
                    placeholder="What should I call you?"
                    maxLength={100}
                    required
                    className="border-white/10 bg-[#121212]/80 text-white placeholder:text-zinc-500"
                  />
                </label>
                <label className="block space-y-2 text-xs font-medium text-zinc-300">
                  <span>Email address</span>
                  <Input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={255}
                    required
                    className="border-white/10 bg-[#121212]/80 text-white placeholder:text-zinc-500"
                  />
                </label>
              </div>

              <label className="block space-y-2 text-xs font-medium text-zinc-300">
                <span>Subject</span>
                <Input
                  name="subject"
                  placeholder="Role or project details"
                  maxLength={150}
                  required
                  className="border-white/10 bg-[#121212]/80 text-white placeholder:text-zinc-500"
                />
              </label>

              <label className="block space-y-2 text-xs font-medium text-zinc-300">
                <span>Your message</span>
                <Textarea
                  name="message"
                  placeholder="Share details about the role, team, or problem..."
                  maxLength={3000}
                  minLength={10}
                  rows={4}
                  required
                  className="border-white/10 bg-[#121212]/80 text-white placeholder:text-zinc-500"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                  <Button
                    type="submit"
                    disabled={sending}
                    className="rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#121212] hover:bg-zinc-200"
                  >
                    Send message <Send className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </motion.div>
                <span className="font-mono text-[10px] text-zinc-500">
                  Opens in your email client
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#121212] py-12">
        <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
          <div className="flex flex-col justify-between gap-8 pb-10 sm:flex-row sm:items-start">
            <div>
              <Wordmark footer />
              <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                Pune, Maharashtra, India · AI Engineer · Forward Deployed Engineer · Software
                Engineer
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
              <a
                href="https://www.linkedin.com/in/devesh-ambekar-34b13b2a0/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn (Devesh Ambekar)
              </a>
              <a
                href="https://deveshambekar.in"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                deveshambekar.in
              </a>
              <a
                href="https://deeprootstudios.in"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                deeprootstudios.in
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[10px] text-zinc-500">
            <span>© 2026 DEVESH SURYAKANT AMBEKAR. ALL RIGHTS RESERVED.</span>
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("home");
              }}
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
            >
              BACK TO TOP <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {showTop && (
        <Button
          variant="outline"
          size="icon"
          aria-label="Back to top"
          onClick={() => scrollToSection("home")}
          className="fixed bottom-6 right-6 z-30 h-10 w-10 rounded-full border-white/15 bg-[#121212]/85 text-zinc-200 shadow-lg backdrop-blur-md hover:border-white/40 hover:bg-white/10"
        >
          <ChevronUp size={18} />
        </Button>
      )}
    </main>
  );
}
