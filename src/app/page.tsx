"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  BadgeCheck,
  ArrowUpRight,
  ArrowDown,
  FileText,
  FolderKanban,
  User,
  Cpu,
  Mail,
  Play,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import projects from "@/data/projects";
import {
  Reveal,
  Parallax,
  staggerContainer,
  staggerItem,
} from "@/components/motion";

const CV_URL =
  "https://drive.google.com/file/d/1uvyNX-ytHuyXzFe-2i69lbMiSNVCVopB/view?usp=drivesdk";

const EXPLORE = [
  {
    href: "/about",
    icon: User,
    title: "About Me",
    desc: "SMKN 8 Malang • Nilai Kerja",
    color: "from-emerald-400/30 to-emerald-600/10",
  },
  {
    href: "/skills",
    icon: Cpu,
    title: "Skills & Stack",
    desc: "Next.js, React, Flutter, Supabase",
    color: "from-sky-400/30 to-blue-600/10",
  },
  {
    href: "/contact",
    icon: Mail,
    title: "Get In Touch",
    desc: "Email, GitHub & Phone",
    color: "from-fuchsia-400/30 to-purple-600/10",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.2]);

  return (
    <div className="w-full">
      {/* ============================= HERO ============================= */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.06]"
      >
        <div className="absolute inset-0 bg-spotify-gradient" />
        <motion.div
          style={{ y: glowY, opacity: glowOpacity }}
          className="pointer-events-none absolute -right-24 -top-32 h-[460px] w-[460px] rounded-full bg-sp-green/25 blur-[110px]"
        />
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sp-green/10 blur-[90px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="flex flex-col md:flex-row items-center gap-9 md:gap-14">
            {/* Album-art style portrait */}
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative shrink-0 animate-float-soft"
            >
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] group">
                <Image
                  src="/zuroo.jpg"
                  alt="Profile"
                  fill
                  priority
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-sp-green-light text-black shadow-xl opacity-0 translate-y-3 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Play size={20} className="fill-black ml-0.5" />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#181818] border border-white/10 px-3 py-1.5 text-[11px] font-mono text-sp-green-light shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-sp-green-light animate-pulse" />
                Available for work
              </div>
            </motion.div>

            {/* Intro */}
            <motion.div
              style={{ y: textY }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-zinc-200 mb-4">
                <BadgeCheck size={15} className="text-sp-green-light" />
                <span>Verified Developer</span>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">Web &amp; Mobile</span>
              </div>

              <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-[0.95]">
                zuhro
              </h1>

              <div className="mt-3 h-8 text-lg sm:text-2xl font-semibold text-sp-green-light">
                <TypeAnimation
                  sequence={["Welcome to my page", 1500, "Web Developer", 1500]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
                <span className="animate-pulse text-white/60">|</span>
              </div>

              <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mx-auto md:mx-0">
                Pelajar SMKN 8 Malang jurusan Rekayasa Perangkat Lunak yang
                fokus pada pengembangan web dan mobile dengan tampilan rapi,
                responsif, dan user-friendly.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sp-green-light text-black font-bold text-sm transition-transform hover:scale-105"
                >
                  <FileText size={16} />
                  <span>View CV</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#242424] border border-white/10 text-white font-bold text-sm transition-colors hover:bg-[#2e2e2e]"
                >
                  <FolderKanban size={16} className="text-sp-green-light" />
                  <span>Projects</span>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <span>SMKN 8 Malang</span>
                <span className="text-sp-green-light/60">•</span>
                <span>Rekayasa Perangkat Lunak</span>
                <span className="text-sp-green-light/60">•</span>
                <span>Flutter / Next.js</span>
              </div>
            </motion.div>
          </div>

          <div className="mt-14 flex items-center justify-center md:justify-start gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
            <ArrowDown size={14} className="text-sp-green-light animate-bounce" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ======================= QUICK EXPLORE ========================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-4">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light">
              Jump back in
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Explore the portfolio
            </h2>
          </div>
          <span className="hidden sm:block text-xs text-zinc-500">
            Tap a card to dive in
          </span>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {EXPLORE.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.href} variants={staggerItem}>
                <Link
                  href={item.href}
                  className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#181818] p-5 transition-all duration-300 hover:bg-[#242424] hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${item.color} border border-white/10 text-white`}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-white group-hover:text-sp-green-light transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sp-green-light text-black opacity-0 translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    <Play size={15} className="fill-black ml-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ===================== FEATURED PROJECTS ======================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light">
              Popular releases
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Selected works &amp; creative experiments
            </p>
          </div>
          <Link
            href="/projects"
            className="group shrink-0 text-xs sm:text-sm font-bold text-sp-green-light hover:underline underline-offset-4"
          >
            <span className="inline-flex items-center gap-1">
              View all
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {projects.map((project) => (
            <motion.div key={project.name} variants={staggerItem}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-[#181818] p-3.5 transition-all duration-300 hover:bg-[#242424] hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-900">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-sp-green-light text-black shadow-xl opacity-0 translate-y-3 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Play size={17} className="fill-black ml-0.5" />
                  </span>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sp-green-light">
                    {project.type}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white group-hover:text-sp-green-light transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ========================= CTA BAND ========================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <Parallax distance={26}>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-sp-green/20 bg-linear-to-br from-[#1db954]/25 via-[#182a1e] to-[#121212] p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sp-green/25 blur-3xl" />
              <div className="relative z-[2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light">
                    Ready when you are
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-lg leading-tight">
                    Let&apos;s create something worth listening to.
                  </h2>
                  <p className="mt-2 text-sm text-zinc-300 max-w-md">
                    Open to collaboration, freelance projects, and new
                    opportunities in web &amp; mobile development.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-sp-green-light px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-105"
                >
                  Get in touch
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </Parallax>
      </section>
    </div>
  );
}
