"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowUpRight,
  FolderKanban,
  Play,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Cpu,
  BookMarked,
  GitCommitHorizontal,
  Activity,
} from "lucide-react";
import Image from "next/image";
import projects from "@/data/projects";
import { gsap } from "@/lib/gsap";

const PERFORMANCE_STATS = [
  {
    value: 22,
    label: "Total Projects",
    icon: FolderGit2,
    sub: "Web, Mobile & UI",
  },
  {
    value: 13,
    label: "Core Technologies",
    icon: Cpu,
    sub: "Frontend, Backend & Design",
  },
  {
    value: 22,
    label: "Public Repositories",
    icon: BookMarked,
    sub: "Open-source on GitHub",
  },
  {
    value: 330,
    label: "Total Git Commits",
    icon: GitCommitHorizontal,
    sub: "Consistent iteration",
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.type === filter);

  const safeActive = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  const goTo = useCallback(
    (idx: number) => {
      if (filtered.length === 0) return;
      const clamped = Math.max(0, Math.min(idx, filtered.length - 1));
      setActiveIdx(clamped);
    },
    [filtered.length]
  );

  // Header entrance + parallax glow
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-badge", {
        x: -30,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.from(".projects-title", {
        y: 32,
        opacity: 0,
        duration: 0.65,
        delay: 0.08,
        ease: "power3.out",
      });
      gsap.from(".projects-subtitle", {
        x: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.14,
        ease: "power3.out",
      });
      gsap.from(".projects-pill", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        delay: 0.2,
        ease: "power2.out",
      });
      gsap.from(".projects-stage", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        delay: 0.22,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to(".projects-glow", {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Project Performance section animations
      gsap.from(".perf-heading", {
        x: -40,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".perf-section",
          start: "top 95%",
          once: true,
        },
      });

      gsap.from(".perf-card", {
        x: (i) => (i % 2 === 0 ? -45 : 45),
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".perf-grid",
          start: "top 95%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".perf-value").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".perf-grid",
            start: "top 95%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goTo(safeActive + 1);
      } else if (e.key === "ArrowLeft") {
        goTo(safeActive - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [safeActive, goTo]);

  const handleFilterChange = (type: string) => {
    setFilter(type);
    setActiveIdx(0);
  };

  // Pointer drag / swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Don't hijack clicks on links or buttons
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStartX.current = e.clientX;
    dragDeltaX.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragDeltaX.current = delta;
    setDragOffset(delta * 0.35);
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    const delta = dragDeltaX.current;
    dragStartX.current = null;
    dragDeltaX.current = 0;
    setDragOffset(0);

    if (delta < -50 && safeActive < filtered.length - 1) {
      goTo(safeActive + 1);
    } else if (delta > 50 && safeActive > 0) {
      goTo(safeActive - 1);
    }
  };

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============================ HEADER =========================== */}
      <section className="projects-header relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="projects-glow pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
          <div className="projects-badge flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <FolderKanban size={15} />
            <span>Portfolio</span>
          </div>
          <h1 className="projects-title text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            My <span className="text-sp-green-light">Projects</span>
          </h1>
          <p className="projects-subtitle mt-2 text-sm sm:text-base text-zinc-400">
            Selected works &amp; creative experiments
          </p>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {["All", "Mobile App", "Web App", "Design"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleFilterChange(type)}
                  className={`projects-pill px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    filter === type
                      ? "bg-sp-green-light text-black"
                      : "bg-[#181818] text-zinc-300 hover:bg-[#242424] border border-white/[0.06]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="font-mono text-xs text-zinc-400">
              <span className="text-sp-green-light font-bold">
                {String(safeActive + 1).padStart(2, "0")}
              </span>{" "}
              / {String(filtered.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PROJECT PERFORMANCE ====================== */}
      <section className="perf-section max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <div className="perf-heading mb-6">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-2">
            <Activity size={14} />
            <span>Metrics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Project Performance
          </h2>
        </div>

        <div className="perf-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERFORMANCE_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="perf-card group bg-[#181818] hover:bg-[#242424] border border-white/[0.06] hover:border-sp-green/40 rounded-2xl p-5 sm:p-6 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-sp-green/15 border border-sp-green/25 flex items-center justify-center text-sp-green-light group-hover:scale-105 transition-transform">
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Stats
                  </span>
                </div>

                <div className="mt-5">
                  <p
                    className="perf-value font-mono text-3xl sm:text-4xl font-extrabold text-white group-hover:text-sp-green-light transition-colors"
                    data-target={stat.value}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-bold text-zinc-200">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">{stat.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============== INTERACTIVE FOCUS / COVERFLOW STAGE ============= */}
      <section className="projects-stage relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Stage Viewport */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative overflow-hidden py-4 select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {/* Centered Track */}
          <div
            className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(50% - var(--card-half) - (${safeActive} * var(--card-step)) + ${dragOffset}px))`,
              ["--card-half" as string]: "min(41vw, 195px)",
              ["--card-step" as string]: "calc(min(82vw, 390px) + 20px)",
            }}
          >
            {filtered.map((project, idx) => {
              const isActive = idx === safeActive;
              const distance = Math.abs(idx - safeActive);

              return (
                <div
                  key={project.name}
                  onClick={() => {
                    if (!isActive) goTo(idx);
                  }}
                  style={{
                    width: "min(82vw, 390px)",
                    marginRight: idx === filtered.length - 1 ? 0 : "20px",
                  }}
                  className={`shrink-0 rounded-2xl border flex flex-col overflow-hidden transition-all duration-500 ${
                    isActive
                      ? "bg-[#181818] border-sp-green/50 shadow-[0_25px_70px_-15px_rgba(30,215,96,0.22)] scale-100 opacity-100 blur-0 z-10"
                      : distance === 1
                      ? "bg-[#141416] border-white/[0.06] scale-[0.91] opacity-55 blur-[2.5px] hover:opacity-80 hover:blur-[1px] cursor-pointer"
                      : "bg-[#141416] border-white/[0.04] scale-[0.84] opacity-30 blur-[4px] cursor-pointer"
                  }`}
                >
                  {/* Cover Image */}
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-zinc-900">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 82vw, 390px"
                      className={`object-cover transition-transform duration-700 ${
                        isActive ? "scale-100 hover:scale-105" : "scale-105"
                      }`}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                    {isActive && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-3 right-3 px-4 py-2 rounded-full bg-sp-green-light hover:scale-105 text-black text-xs font-bold flex items-center gap-1.5 shadow-xl transition"
                      >
                        <Play size={13} className="fill-black" />
                        <span>
                          {project.type === "Mobile App"
                            ? "View on GitHub"
                            : "View Project"}
                        </span>
                      </a>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] text-sp-green-light border border-white/[0.06]">
                        {project.type}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h2
                      className={`mt-3 text-xl font-bold transition-colors ${
                        isActive ? "text-white" : "text-zinc-300"
                      }`}
                    >
                      {project.name}
                    </h2>

                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                      {isActive ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sp-green-light hover:underline"
                        >
                          <span>
                            {project.type === "Mobile App"
                              ? "View on GitHub"
                              : "View Project"}
                          </span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="text-xs font-mono text-zinc-500">
                          Klik untuk fokus
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls: Prev / Dots / Next */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(safeActive - 1)}
            disabled={safeActive === 0}
            className="w-10 h-10 rounded-full bg-[#181818] hover:bg-[#242424] disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Previous project"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {filtered.map((project, idx) => (
              <button
                key={project.name}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Select ${project.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeActive
                    ? "w-8 bg-sp-green-light"
                    : "w-2 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(safeActive + 1)}
            disabled={safeActive === filtered.length - 1}
            className="w-10 h-10 rounded-full bg-[#181818] hover:bg-[#242424] disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Next project"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <p className="mt-3 text-center text-[11px] font-mono text-zinc-500">
          Geser, klik kartu samping, atau gunakan tombol panah untuk berpindah
          project
        </p>
      </section>
    </div>
  );
}
