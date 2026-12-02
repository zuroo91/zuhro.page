"use client";

import { useState } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import {
  SiFlutter,
  SiNextdotjs,
  SiSupabase,
  SiMysql,
  SiFigma,
  SiCanva,
} from "react-icons/si";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
} from "@/components/motion";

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
        icon: <FaJs className="text-4xl sm:text-5xl text-yellow-400" />,
        name: "JavaScript",
        tag: "Language",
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
        icon: <SiSupabase className="text-4xl sm:text-5xl text-emerald-400" />,
        name: "Supabase",
        tag: "BaaS / Auth",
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

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === activeCategory);

  return (
    <div className="w-full">
      {/* ============================ HEADER =========================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <Cpu size={15} />
            <span>Tech Stack</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none"
          >
            My <span className="text-sp-green-light">Skills</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-zinc-400"
          >
            Tools &amp; technologies I use
          </motion.p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...SKILL_GROUPS.map((g) => g.title)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-sp-green-light text-black scale-105"
                    : "bg-[#242424] text-zinc-300 border border-white/[0.06] hover:bg-[#2e2e2e] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ GROUPS =========================== */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12"
      >
        {visibleGroups.map((group) => (
          <section key={group.title}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {group.title}
              </h2>
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                {group.items.length} items
              </span>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
            >
              {group.items.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={staggerItem}
                  className="group rounded-2xl border border-white/[0.06] bg-[#181818] p-5 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-[#242424] hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#121212] border border-white/[0.05] transition-transform duration-300 group-hover:scale-110">
                    {skill.icon}
                  </div>
                  <p className="mt-4 text-sm sm:text-base font-bold text-white group-hover:text-sp-green-light transition-colors">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    {skill.tag}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>
        ))}
      </motion.div>
    </div>
  );
}
