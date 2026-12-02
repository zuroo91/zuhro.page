"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { GraduationCap, CheckCircle2, BadgeCheck, Code2 } from "lucide-react";
import { gsap } from "@/lib/gsap";

const WORK_VALUES = [
  "Selalu berusaha meningkatkan kualitas hasil kerja",
  "Terbuka terhadap feedback untuk pengembangan diri",
  "Mampu bekerja mandiri maupun dalam tim",
];

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image reveal (slide + scale) & text directional entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".about-image-wrap", {
          x: -55,
          scale: 0.9,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          ".about-image-inner",
          {
            scale: 1.2,
            duration: 1,
          },
          "<"
        )
        .from(
          ".about-badge",
          { y: -20, opacity: 0, duration: 0.5 },
          "-=0.55"
        )
        .from(
          ".about-title",
          { x: -35, opacity: 0, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".about-bio",
          { x: 40, opacity: 0, duration: 0.65 },
          "-=0.45"
        );

      // Hero parallax on scroll
      gsap.to(".about-glow", {
        y: 130,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(".about-image-parallax", {
        y: -55,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Left card slides from left, Right card slides from right
      gsap.from(".about-card-left", {
        x: -75,
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-details",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".about-card-right", {
        x: 75,
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-details",
          start: "top 84%",
          once: true,
        },
      });

      // Work values list items: alternating stagger
      gsap.from(".about-value-item", {
        x: (i) => (i % 2 === 0 ? -36 : 36),
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-values-list",
          start: "top 85%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============================ HERO ============================= */}
      <section className="about-hero relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="about-glow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12 flex flex-col md:flex-row items-center md:items-end gap-8">
          <div className="about-image-parallax relative shrink-0">
            <div className="about-image-wrap relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <Image
                src="/pfp.jpeg"
                alt="foto ku"
                fill
                priority
                sizes="(max-width: 640px) 176px, 208px"
                className="about-image-inner object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          <div className="text-center md:text-left max-w-2xl">
            <div className="about-badge inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sp-green-light mb-3">
              <BadgeCheck size={15} />
              <span>Developer Profile</span>
            </div>

            <h1 className="about-title text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              Zuhro
            </h1>

            <p className="about-bio mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Software Engineer student at SMKN 8 Malang with a focus on web and mobile development. Interested in creating clean, responsive, and user-friendly interfaces. Experienced in using Flutter and continuously improving my skills through hands-on projects.
            </p>
          </div>
        </div>
      </section>

      {/* ========================= DETAILS GRID ======================== */}
      <section className="about-details max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pendidikan Saat Ini */}
        <div className="about-card-left bg-[#181818] border border-white/[0.06] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-sp-green/15 border border-sp-green/30 flex items-center justify-center text-sp-green-light">
                <GraduationCap size={20} />
              </div>
              <h2 className="text-xl font-bold text-white">
                Pendidikan Saat Ini
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#121212] border border-white/[0.05]">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Sekolah
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  SMKN 8 Malang
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121212] border border-white/[0.05]">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Jurusan
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  Rekayasa Perangkat Lunak
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Code2 size={15} className="text-sp-green-light" />
            <span>Focus: Web &amp; Mobile Development (Flutter)</span>
          </div>
        </div>

        {/* Nilai Kerja */}
        <div className="about-card-right bg-[#181818] border border-white/[0.06] rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sp-green/15 border border-sp-green/30 flex items-center justify-center text-sp-green-light">
              <CheckCircle2 size={20} />
            </div>
            <h2 className="text-xl font-bold text-white">Nilai Kerja</h2>
          </div>

          <ul className="about-values-list space-y-3">
            {WORK_VALUES.map((val, idx) => (
              <li
                key={idx}
                className="about-value-item flex items-start gap-3.5 p-4 rounded-xl bg-[#121212] border border-white/[0.05]"
              >
                <span className="font-mono text-xs font-bold text-sp-green-light bg-sp-green/15 border border-sp-green/25 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-zinc-200 leading-snug">
                  {val}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
