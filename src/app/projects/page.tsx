"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderKanban, Play } from "lucide-react";
import Image from "next/image";
import projects from "@/data/projects";
import {
  staggerContainer,
  staggerItem,
} from "@/components/motion";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.type === filter);

  return (
    <div className="w-full">
      {/* ============================ HEADER =========================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <FolderKanban size={15} />
            <span>Portfolio</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none"
          >
            My <span className="text-sp-green-light">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-zinc-400"
          >
            Selected works &amp; creative experiments
          </motion.p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["All", "Mobile App", "Web App", "Design"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filter === type
                    ? "bg-sp-green-light text-black scale-105"
                    : "bg-[#242424] text-zinc-300 border border-white/[0.06] hover:bg-[#2e2e2e] hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ GRID ============================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
          <span>{filter === "All" ? "All work" : filter}</span>
          <span className="text-sp-green-light">
            {String(filtered.length).padStart(2, "0")} results
          </span>
        </div>

        <motion.div
          key={filter}
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <motion.article
              key={project.name}
              variants={staggerItem}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#181818] transition-all duration-300 hover:bg-[#242424] hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden bg-zinc-900">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    project.type === "Mobile App"
                      ? `View ${project.name} on GitHub`
                      : `View ${project.name}`
                  }
                  className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-sp-green-light text-black shadow-xl opacity-0 translate-y-3 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Play size={18} className="fill-black ml-0.5" />
                </a>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="self-start rounded-full border border-sp-green/25 bg-sp-green/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-sp-green-light">
                  {project.type}
                </span>

                <h2 className="mt-3 text-lg font-bold text-white group-hover:text-sp-green-light transition-colors">
                  {project.name}
                </h2>

                <p className="mt-2 flex-1 text-sm text-zinc-400 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4 border-t border-white/[0.06] pt-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 transition-colors hover:text-sp-green-light"
                  >
                    <span>
                      {project.type === "Mobile App"
                        ? "View on GitHub"
                        : "View Project"}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
