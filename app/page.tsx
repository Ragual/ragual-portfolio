"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

import MouseGlow from "./components/MouseGlow";
import Reveal from "./components/Reveal";
import BackgroundEffects from "./components/BackgroundEffects";


// ═════════════════════════════════════════════
// DATA
// ═════════════════════════════════════════════

const projects = [
  {
    number: "01",
    title: "LedgerPilot",
    subtitle: "AI-Powered Payment Reconciliation",
    description:
      "An AI-assisted payment reconciliation and exception management platform that automatically detects payment mismatches, investigates anomalies, and helps finance teams resolve exceptions faster.",
    tags: ["Python", "Gemini AI", "Pandas", "Streamlit", "Finance"],
    github: "https://github.com/Ragual/ledgerpilot",
  },
  {
    number: "02",
    title: "Gym & Fitness Analytics DB",
    subtitle: "PostgreSQL Database System",
    description:
      "A relational fitness analytics database designed to manage members, workouts, exercises, trainers, attendance, and performance metrics using PostgreSQL.",
    tags: [
      "Python",
      "PostgreSQL",
      "Pandas",
      "Scikit-learn",
      "ETL",
      "FastAPI",
      "Streamlit",
      "Docker"
    ],
    github: "https://github.com/Ragual/gym-fitness-analytics",
  },
  {
    number: "03",
    title: "Sales Analysis Dashboard",
    subtitle: "Business Intelligence Dashboard",
    description:
      "An interactive sales analytics dashboard focused on revenue, profit, regional performance, product trends, and important business KPIs.",
    tags: ["Power BI", "Excel", "Data Analysis", "Visualization"],
    github: "#",
  },
];

const skills = [
  "Python",
  "SQL",
  "PostgreSQL",
  "Java",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Power BI",
  "Excel",
  "Streamlit",
  "Git",
  "GitHub",
];

const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025",
    issuer: "Oracle",
    description: "AI Foundations Associate",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM Skills Network",
    description: "SQL and relational database fundamentals",
  },
  {
    title: "Data Analytics",
    issuer: "DataCamp",
    description: "Data analysis and visualization fundamentals",
  },
  {
    title: "AI, ML & Data Analysis Internship",
    issuer: "InternPe",
    description:
      "Practical exposure to artificial intelligence, machine learning and data analysis",
  },
];


// ═════════════════════════════════════════════
// INTERACTIVE CARD
// ═════════════════════════════════════════════

function InteractiveCard({
  children,
}: {
  children: ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const card = cardRef.current;

    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
    `;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;

    if (!card) return;

    card.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0)
    `;
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        boxShadow: "0 25px 80px rgba(0, 0, 0, 0.45)",
      }}
      transition={{
        duration: 0.2,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition-[transform,box-shadow] duration-200 ease-out md:p-8"
      style={
        {
          transformStyle: "preserve-3d",
          "--mouse-x": "50%",
          "--mouse-y": "50%",
        } as React.CSSProperties
      }
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(34,211,238,0.12), transparent 70%)",
        }}
      />

      {/* Border glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(34,211,238,0.3)",
        }}
      />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}


// ═════════════════════════════════════════════
// MAGNETIC BUTTON
// ═════════════════════════════════════════════

function MagneticButton({
  children,
  href,
  primary = false,
}: {
  children: ReactNode;
  href: string;
  primary?: boolean;
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const button = buttonRef.current;

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    const button = buttonRef.current;

    if (!button) return;

    button.style.transform = "translate(0, 0)";
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      target={href === "/resume.pdf" ? "_blank" : undefined}
      rel={href === "/resume.pdf" ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-medium transition-all duration-200 ${
        primary
          ? "border-cyan-300/30 bg-cyan-400 text-black hover:bg-cyan-300"
          : "border-white/10 bg-white/[0.04] text-white hover:border-white/20 hover:bg-white/[0.08]"
      }`}
    >
      {children}
    </a>
  );
}


// ═════════════════════════════════════════════
// HERO PARTICLES
// ═════════════════════════════════════════════

function HeroParticles() {
  const particles = Array.from({ length: 25 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, index) => {
        const left = (index * 37) % 100;
        const top = (index * 61) % 100;
        const duration = 4 + (index % 5);

        return (
          <motion.div
            key={index}
            className="absolute h-1 w-1 rounded-full bg-cyan-300/30"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.15, 0.7, 0.15],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay: index * 0.15,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}


// ═════════════════════════════════════════════
// SECTION DIVIDER
// ═════════════════════════════════════════════

function SectionDivider() {
  return (
    <div className="mx-auto my-4 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  );
}


// ═════════════════════════════════════════════
// ANIMATED STAT
// ═════════════════════════════════════════════

function AnimatedStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const number = parseInt(
      value.replace(/\D/g, ""),
      10
    );

    if (Number.isNaN(number)) {
      setDisplay(value);
      return;
    }

    let current = 0;

    const interval = setInterval(() => {
      current += Math.max(
        1,
        Math.ceil(number / 20)
      );

      if (current >= number) {
        current = number;
        clearInterval(interval);
      }

      setDisplay(
        `${current}${value.replace(/[0-9]/g, "")}`
      );
    }, 45);

    return () => clearInterval(interval);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold text-white md:text-4xl">
        {display}
      </div>

      <div className="mt-2 text-sm text-white/40">
        {label}
      </div>
    </div>
  );
}


// ═════════════════════════════════════════════
// MAIN PAGE
// ═════════════════════════════════════════════

export default function Home() {
  const [scrollProgress, setScrollProgress] =
    useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

      if (height <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress =
        (scrollTop / height) * 100;

      setScrollProgress(
        Math.min(100, Math.max(0, progress))
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* Background */}
      <BackgroundEffects />

      {/* Mouse glow */}
      <MouseGlow />

      {/* Scroll progress */}
      <div
        className="fixed left-0 top-0 z-[100] h-[2px] bg-cyan-400"
        style={{
          width: `${scrollProgress}%`,
        }}
      />

      {/* ═══════════════════════════════════════ */}
      {/* NAVBAR */}
      {/* ═══════════════════════════════════════ */}

      <nav className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-xl">

          <a
            href="#home"
            className="text-sm font-semibold tracking-wide"
          >
            RAGUAL<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-6 text-xs text-white/50 md:flex">
            <a
              href="#about"
              className="transition hover:text-white"
            >
              About
            </a>

            <a
              href="#projects"
              className="transition hover:text-white"
            >
              Projects
            </a>

            <a
              href="#experience"
              className="transition hover:text-white"
            >
              Experience
            </a>

            <a
              href="#skills"
              className="transition hover:text-white"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="transition hover:text-white"
            >
              Contact
            </a>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >
            Resume
          </a>
        </div>
      </nav>


      {/* ═══════════════════════════════════════ */}
      {/* HERO */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pt-24"
      >
        <HeroParticles />

        <div className="relative z-10 mx-auto w-full max-w-6xl">

          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/10 bg-cyan-300/[0.04] px-4 py-2 text-xs text-cyan-300/80">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              Data Science Student · Builder · Problem Solver
            </div>
          </Reveal>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-8xl"
          >
            {[
              "Turning",
              "data",
              "into",
              "intelligent",
              "solutions.",
            ].map((word, index) => (
              <motion.span
                key={word}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 50,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className={`mr-3 inline-block ${
                  index >= 3
                    ? "text-cyan-300"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-2xl text-base leading-7 text-white/45 md:text-lg">
              I&apos;m Ragual — a Data Science student
              focused on Python, SQL, AI, analytics and
              building practical systems that solve
              real-world problems.
            </p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                href="#projects"
                primary
              >
                Explore my work
              </MagneticButton>

              <MagneticButton href="/resume.pdf">
                View resume
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.65}>
            <div className="mt-16 flex flex-wrap gap-12 border-t border-white/10 pt-8">
              <AnimatedStat
                value="3"
                label="Featured Projects"
              />

              <AnimatedStat
                value="12"
                label="Core Skills"
              />

              <AnimatedStat
                value="1"
                label="Industry Internship"
              />

              <AnimatedStat
                value="2026"
                label="Building Since"
              />
            </div>
          </Reveal>

        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* ABOUT */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="about"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">

          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/70">
              About
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              Curious about data.
              <br />
              Serious about building.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <Reveal>
              <InteractiveCard>
                <p className="text-base leading-8 text-white/55">
                  I&apos;m currently pursuing a B.Sc. in
                  Data Science and developing my skills
                  across data analytics, machine learning,
                  databases and software development.
                </p>

                <p className="mt-6 text-base leading-8 text-white/55">
                  My approach is simple: understand the
                  problem, work with the data, build a
                  practical solution, and keep improving it.
                </p>
              </InteractiveCard>
            </Reveal>

            <Reveal delay={0.15}>
              <InteractiveCard>
                <div className="flex h-full flex-col justify-between">

                  <div>
                    <div className="text-sm text-white/30">
                      Currently exploring
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {[
                        "Data Engineering",
                        "Machine Learning",
                        "Generative AI",
                        "Analytics",
                        "Cloud",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 text-sm text-white/35">
                    Always learning.
                    <span className="text-cyan-300">
                      {" "}
                      Always building.
                    </span>
                  </div>

                </div>
              </InteractiveCard>
            </Reveal>

          </div>
        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* PROJECTS */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="projects"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">

          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/70">
              Selected Work
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Things I&apos;ve built.
            </h2>

            <p className="mt-5 max-w-2xl text-white/40">
              A selection of projects where data,
              software and problem-solving come together.
            </p>
          </Reveal>


          <div className="mt-14 space-y-6">

            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                delay={index * 0.1}
              >
                <InteractiveCard>

                  <div className="grid gap-8 md:grid-cols-[100px_1fr_auto] md:items-start">

                    <div className="text-sm font-medium text-cyan-400/60">
                      {project.number}
                    </div>

                    <div>

                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        {project.subtitle}
                      </p>

                      <h3 className="mt-3 text-2xl font-semibold md:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-5 max-w-3xl leading-7 text-white/45">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-white/45"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>

                    <div className="md:text-right">
                      {project.github !== "#" ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex rounded-full border border-white/10 px-4 py-2 text-xs text-white/60 transition hover:border-cyan-300/30 hover:text-cyan-300"
                        >
                          GitHub ↗
                        </a>
                      ) : (
                        <span className="inline-flex rounded-full border border-white/10 px-4 py-2 text-xs text-white/25">
                          Coming soon
                        </span>
                      )}
                    </div>

                  </div>

                </InteractiveCard>
              </Reveal>
            ))}

          </div>
        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* EXPERIENCE */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="experience"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">

          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/70">
              Experience
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Getting real-world exposure.
            </h2>
          </Reveal>


          <Reveal delay={0.15}>
            <div className="mt-14 border-l border-white/10 pl-6 md:pl-10">

              <div className="relative">

                <div className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#050505] shadow-[0_0_15px_rgba(34,211,238,0.5)] md:-left-[47px]" />

                <div className="flex flex-col justify-between gap-4 md:flex-row">

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-400/60">
                      May 2026 — June 2026
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold">
                      AI / ML Intern
                    </h3>

                    <p className="mt-1 text-white/35">
                      InternPe
                    </p>
                  </div>

                  <div className="text-sm text-white/25">
                    Internship
                  </div>

                </div>

                <p className="mt-6 max-w-3xl leading-8 text-white/45">
                  Worked on practical tasks involving
                  artificial intelligence, machine learning
                  and data analysis while gaining experience
                  with real-world workflows and problem
                  solving.
                </p>

              </div>

            </div>
          </Reveal>

        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* CERTIFICATIONS */}
      {/* ═══════════════════════════════════════ */}

      <section className="px-6 py-28">
        <div className="mx-auto max-w-6xl">

          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/70">
              Certifications
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Learning beyond the classroom.
            </h2>
          </Reveal>


          <div className="mt-14 grid gap-5 md:grid-cols-2">

            {certifications.map(
              (certification, index) => (
                <Reveal
                  key={certification.title}
                  delay={index * 0.08}
                >
                  <InteractiveCard>

                    <div className="flex gap-5">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.05] text-cyan-300">
                        ✓
                      </div>

                      <div>
                        <p className="text-xs text-cyan-400/60">
                          {certification.issuer}
                        </p>

                        <h3 className="mt-2 text-lg font-medium">
                          {certification.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-white/35">
                          {certification.description}
                        </p>
                      </div>

                    </div>

                  </InteractiveCard>
                </Reveal>
              )
            )}

          </div>
        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* SKILLS */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="skills"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">

          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/70">
              Skills
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              My toolkit.
            </h2>
          </Reveal>


          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap gap-3">

              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.04,
                    duration: 0.4,
                  }}
                  whileHover={{
                    y: -4,
                    scale: 1.04,
                  }}
                  className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm text-white/55 transition hover:border-cyan-300/20 hover:text-cyan-300"
                >
                  {skill}
                </motion.div>
              ))}

            </div>
          </Reveal>

        </div>
      </section>


      <SectionDivider />


      {/* ═══════════════════════════════════════ */}
      {/* CONTACT */}
      {/* ═══════════════════════════════════════ */}

      <section
        id="contact"
        className="px-6 py-32"
      >
        <div className="mx-auto max-w-6xl">

          <Reveal>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] p-8 md:p-16">

              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />

              <div className="relative z-10">

                <p className="text-xs uppercase tracking-[0.3em] text-cyan-400/70">
                  Contact
                </p>

                <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight md:text-7xl">
                  Let&apos;s build something
                  <span className="text-cyan-300">
                    {" "}
                    useful.
                  </span>
                </h2>

                <p className="mt-7 max-w-2xl leading-8 text-white/40">
                  I&apos;m open to internships, entry-level
                  opportunities, collaborations and interesting
                  data-driven projects.
                </p>

                <div className="mt-10 flex flex-wrap gap-3">

                  <MagneticButton
                    href="mailto:ragual11052006@gmail.com"
                    primary
                  >
                    Get in touch
                  </MagneticButton>

                  <MagneticButton
                    href="https://github.com/Ragual"
                  >
                    GitHub ↗
                  </MagneticButton>

                  <MagneticButton
                    href="https://www.linkedin.com/in/ragual-i-9aa590272/"
                  >
                    LinkedIn ↗
                  </MagneticButton>

                </div>

              </div>

            </div>

          </Reveal>

        </div>
      </section>


      {/* ═══════════════════════════════════════ */}
      {/* FOOTER */}
      {/* ═══════════════════════════════════════ */}

      <footer className="border-t border-white/10 px-6 py-8">

        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-white/25 md:flex-row">

          <p>
            © 2026 Ragual. Built with Next.js,
            TypeScript & Framer Motion.
          </p>

          <a
            href="#home"
            className="transition hover:text-cyan-300"
          >
            Back to top ↑
          </a>

        </div>

      </footer>

    </main>
  );
}