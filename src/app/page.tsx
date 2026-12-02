"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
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
import projects from "@/data/projects";
import { gsap } from "@/lib/gsap";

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
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance choreography (directional)
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-image-wrap", {
          x: -50,
          scale: 0.88,
          opacity: 0,
          duration: 0.85,
        })
        .from(
          ".hero-image-inner",
          {
            scale: 1.2,
            duration: 1,
          },
          "<"
        )
        .from(
          ".hero-badge",
          { x: -35, opacity: 0, duration: 0.55 },
          "-=0.6"
        )
        .from(
          ".hero-title",
          { y: 40, opacity: 0, duration: 0.65 },
          "-=0.45"
        )
        .from(
          ".hero-subtitle",
          { x: 35, opacity: 0, duration: 0.6 },
          "-=0.45"
        )
        .from(
          ".hero-desc",
          { y: 24, opacity: 0, duration: 0.55 },
          "-=0.4"
        )
        .from(
          ".hero-cta",
          { y: 20, scale: 0.94, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.35"
        )
        .from(
          ".hero-meta",
          { x: -24, opacity: 0, duration: 0.5 },
          "-=0.3"
        );

      // Hero parallax layers
      gsap.to(".hero-glow", {
        y: 160,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(".hero-image-parallax", {
        y: -70,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(".hero-text-parallax", {
        y: 50,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Explore section header (left & right)
      gsap.from(".explore-heading-left", {
        x: -45,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".explore-section",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".explore-heading-right", {
        x: 45,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".explore-section",
          start: "top 85%",
          once: true,
        },
      });

      // Explore cards: alternating left / center-up / right with stagger
      gsap.from(".explore-card", {
        x: (i) => (i === 0 ? -70 : i === 2 ? 70 : 0),
        y: (i) => (i === 1 ? 50 : 24),
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".explore-grid",
          start: "top 84%",
          once: true,
        },
      });

      // Featured Projects header
      gsap.from(".featured-heading-left", {
        x: -50,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-section",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".featured-heading-right", {
        x: 50,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-section",
          start: "top 84%",
          once: true,
        },
      });

      // Featured cards: alternating left/right + tilt + stagger
      gsap.from(".featured-card", {
        x: (i) => (i % 2 === 0 ? -60 : 60),
        y: 40,
        rotation: (i) => (i % 2 === 0 ? -1.8 : 1.8),
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-grid",
          start: "top 82%",
          once: true,
        },
      });

      // Featured card images: smooth slide & scale reveal
      gsap.from(".featured-img", {
        scale: 1.22,
        yPercent: 10,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-grid",
          start: "top 82%",
          once: true,
        },
      });

      // CTA Band: creative section transition + parallax
      gsap.from(".cta-band", {
        y: 55,
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top 86%",
          once: true,
        },
      });

      gsap.to(".cta-band-parallax", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, rootRef);

    const refreshId = setTimeout(() => {
      import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    }, 120);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============================= HERO ============================= */}
      <section className="hero-section relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="hero-glow pointer-events-none absolute -right-24 -top-32 h-[460px] w-[460px] rounded-full bg-sp-green/25 blur-[110px]" />
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sp-green/10 blur-[90px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="flex flex-col md:flex-row items-center gap-9 md:gap-14">
            {/* Album-art style portrait */}
            <div className="hero-image-parallax relative shrink-0">
              <div className="hero-image-wrap relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] group animate-float-soft">
                <Image
                  src="/zuroo.jpg"
                  alt="Profile"
                  fill
                  priority
                  sizes="(max-width: 640px) 224px, 256px"
                  className="hero-image-inner object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-sp-green-light text-black shadow-xl opacity-0 translate-y-3 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Play size={20} className="fill-black ml-0.5" />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#181818] border border-white/10 px-3 py-1.5 text-[11px] font-mono text-sp-green-light shadow-lg whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-sp-green-light animate-pulse" />
                SOFTWARE ENGINEER
              </div>
            </div>

            {/* Intro */}
            <div className="hero-text-parallax text-center md:text-left">
              <div className="hero-badge inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-zinc-200 mb-4">
                <BadgeCheck size={15} className="text-sp-green-light" />
                <span>Verified Developer</span>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">Web &amp; Mobile</span>
              </div>

              <h1 className="hero-title text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-[0.95]">
                zuhro
              </h1>

              <div className="hero-subtitle mt-3 h-8 text-lg sm:text-2xl font-semibold text-sp-green-light">
                <TypeAnimation
                  sequence={["Welcome to my page", 1500, "Web Developer", 1500]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
                <span className="animate-pulse text-white/60">|</span>
              </div>

              <p className="hero-desc mt-4 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mx-auto md:mx-0">
                Design user-friendly interfaces in Figma and build web products from the ground up — from database schemas and backend logic to the screens people actually use.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sp-green-light text-black font-bold text-sm transition-transform hover:scale-105"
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
                  className="hero-cta group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#242424] border border-white/10 text-white font-bold text-sm transition-colors hover:bg-[#2e2e2e]"
                >
                  <FolderKanban size={16} className="text-sp-green-light" />
                  <span>Projects</span>
                </Link>
              </div>

              <div className="hero-meta mt-7 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <span>SMKN 8 Malang</span>
                <span className="text-sp-green-light/60">•</span>
                <span>Rekayasa Perangkat Lunak</span>
                <span className="text-sp-green-light/60">•</span>
                <span>Flutter / Next.js</span>
              </div>
            </div>
          </div>

          <div className="mt-14 flex items-center justify-center md:justify-start gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
            <ArrowDown size={14} className="text-sp-green-light animate-bounce" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ======================= QUICK EXPLORE ========================= */}
      <section className="explore-section max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-4">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="explore-heading-left">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light">
              Jump back in
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Explore the portfolio
            </h2>
          </div>
          <span className="explore-heading-right hidden sm:block text-xs text-zinc-500">
            Tap a card to dive in
          </span>
        </div>

        <div className="explore-grid grid grid-cols-1 sm:grid-cols-3 gap-4">
          {EXPLORE.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.href} className="explore-card">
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
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== FEATURED PROJECTS ======================= */}
      <section className="featured-section max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="featured-heading-left">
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
            className="featured-heading-right group shrink-0 text-xs sm:text-sm font-bold text-sp-green-light hover:underline underline-offset-4"
          >
            <span className="inline-flex items-center gap-1">
              View all
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        </div>

        <div className="featured-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <div key={project.name} className="featured-card">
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
                    className="featured-img object-cover transition-transform duration-700 group-hover:scale-110"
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
            </div>
          ))}
        </div>
      </section>

      {/* ========================= CTA BAND ========================== */}
      <section className="cta-section max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="cta-band-parallax">
          <div className="cta-band relative overflow-hidden rounded-3xl border border-sp-green/20 bg-linear-to-br from-[#1db954]/25 via-[#182a1e] to-[#121212] p-8 sm:p-12">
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
        </div>
      </section>
    </div>
  );
}
