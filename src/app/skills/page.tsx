"use client";

import { useEffect, useRef, useState } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiFlutter,
  SiNextdotjs,
  SiSupabase,
  SiMysql,
  SiFigma,
  SiCanva,
  SiTypescript,
  SiTailwindcss,
  SiDart,
  SiPostgresql,
} from "react-icons/si";
import { Cpu } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: [
      {
        icon: <FaHtml5 className="text-4xl sm:text-5xl text-orange-500" />,
        name: "HTML",
        tag: "Markup",
      },
      {
        icon: <FaCss3Alt className="text-4xl sm:text-5xl text-blue-500" />,
        name: "CSS",
        tag: "Styling",
      },
      {
        icon: <SiTailwindcss className="text-4xl sm:text-5xl text-sky-400" />,
        name: "Tailwind CSS",
        tag: "CSS Framework",
      },
      {
        icon: <FaJs className="text-4xl sm:text-5xl text-yellow-400" />,
        name: "JavaScript",
        tag: "Language",
      },
      {
        icon: <SiTypescript className="text-4xl sm:text-5xl text-blue-500" />,
        name: "TypeScript",
        tag: "Typed JS",
      },
      {
        icon: <FaReact className="text-4xl sm:text-5xl text-cyan-400" />,
        name: "React",
        tag: "UI Library",
      },
      {
        icon: <SiNextdotjs className="text-4xl sm:text-5xl text-white" />,
        name: "Next.js",
        tag: "Framework",
      },
    ],
  },
  {
    title: "Mobile & Backend",
    items: [
      {
        icon: <SiFlutter className="text-4xl sm:text-5xl text-sky-400" />,
        name: "Flutter",
        tag: "Mobile SDK",
      },
      {
        icon: <SiDart className="text-4xl sm:text-5xl text-cyan-500" />,
        name: "Dart",
        tag: "Language",
      },
      {
        icon: <FaNodeJs className="text-4xl sm:text-5xl text-green-500" />,
        name: "Node.js",
        tag: "Runtime",
      },
      {
        icon: <SiSupabase className="text-4xl sm:text-5xl text-emerald-400" />,
        name: "Supabase",
        tag: "BaaS / Auth",
      },
      {
        icon: <SiPostgresql className="text-4xl sm:text-5xl text-sky-500" />,
        name: "PostgreSQL",
        tag: "Database",
      },
      {
        icon: <SiMysql className="text-4xl sm:text-5xl text-blue-400" />,
        name: "MySQL",
        tag: "Database",
      },
    ],
  },
  {
    title: "Design & Tools",
    items: [
      {
        icon: <SiFigma className="text-4xl sm:text-5xl text-pink-400" />,
        name: "Figma",
        tag: "UI/UX Design",
      },
      {
        icon: <SiCanva className="text-4xl sm:text-5xl text-teal-400" />,
        name: "Canva",
        tag: "Visuals",
      },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const rootRef = useRef<HTMLDivElement>(null);

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      gsap.from(".skills-badge", {
        x: -30,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.from(".skills-title", {
        y: 32,
        opacity: 0,
        duration: 0.65,
        delay: 0.08,
        ease: "power3.out",
      });
      gsap.from(".skills-subtitle", {
        x: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.14,
        ease: "power3.out",
      });
      gsap.from(".skills-pill", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        delay: 0.2,
        ease: "power2.out",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Group headers & alternating skill cards
      gsap.utils.toArray<HTMLElement>(".skill-group").forEach((groupEl) => {
        const title = groupEl.querySelector(".skill-group-title");
        const count = groupEl.querySelector(".skill-group-count");
        const cards = groupEl.querySelectorAll(".skill-card");

        if (title) {
          gsap.from(title, {
            x: -40,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: groupEl,
              start: "top 85%",
              once: true,
            },
          });
        }

        if (count) {
          gsap.from(count, {
            x: 40,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: groupEl,
              start: "top 85%",
              once: true,
            },
          });
        }

        if (cards.length) {
          gsap.from(cards, {
            x: (i) => (i % 2 === 0 ? -48 : 48),
            y: 30,
            scale: 0.9,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: groupEl,
              start: "top 82%",
              once: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============================ HEADER =========================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
          <div className="skills-badge flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <Cpu size={15} />
            <span>Tech Stack</span>
          </div>
          <h1 className="skills-title text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            My <span className="text-sp-green-light">Skills</span>
          </h1>
          <p className="skills-subtitle mt-2 text-sm sm:text-base text-zinc-400">
            Tools &amp; technologies I use
          </p>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...SKILL_GROUPS.map((g) => g.title)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`skills-pill px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? "bg-sp-green-light text-black"
                    : "bg-[#181818] text-zinc-300 hover:bg-[#242424] border border-white/[0.06]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== SKILL GROUPS ========================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {visibleGroups.map((group) => (
          <section key={group.title} className="skill-group">
            <div className="flex items-center justify-between mb-5">
              <h2 className="skill-group-title text-lg sm:text-xl font-bold text-white">
                {group.title}
              </h2>
              <span className="skill-group-count text-xs font-mono text-zinc-500">
                {group.items.length} items
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className="skill-card group bg-[#181818] hover:bg-[#242424] border border-white/[0.06] hover:border-sp-green/40 rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-colors duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#121212] border border-white/[0.05] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <p className="mt-4 text-sm sm:text-base font-bold text-white">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-mono text-zinc-500">
                    {skill.tag}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
