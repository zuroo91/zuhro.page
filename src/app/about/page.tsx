"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, CheckCircle2, BadgeCheck, Code2 } from "lucide-react";
import {
  Reveal,
  staggerContainer,
  staggerItem,
} from "@/components/motion";

const WORK_VALUES = [
  "Selalu berusaha meningkatkan kualitas hasil kerja",
  "Terbuka terhadap feedback untuk pengembangan diri",
  "Mampu bekerja mandiri maupun dalam tim",
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <div className="w-full">
      {/* ============================ HERO ============================= */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.06]"
      >
        <div className="absolute inset-0 bg-spotify-gradient" />
        <motion.div
          style={{ y: glowY }}
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sp-green/20 blur-[110px]"
        />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12 flex flex-col md:flex-row items-center md:items-end gap-8">
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative shrink-0"
          >
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
              <Image
                src="/pfp.jpeg"
                alt="foto ku"
                fill
                priority
                sizes="(max-width: 640px) 176px, 208px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center md:text-left max-w-2xl"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-sp-green-light mb-3">
              <BadgeCheck size={14} />
              <span>Developer Profile</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
              Zuhro
            </h1>

            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Pelajar SMKN 8 Malang jurusan RPL yang fokus pada pengembangan web
              dan mobile. Memiliki ketertarikan dalam membuat tampilan aplikasi
              yang rapi, responsif, dan user-friendly. Terbiasa menggunakan
              Flutter serta terus mengembangkan kemampuan melalui berbagai
              project.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2 text-[11px] font-mono uppercase tracking-wider">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-zinc-300">
                SMKN 8 Malang
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-zinc-300">
                Rekayasa Perangkat Lunak
              </span>
              <span className="rounded-full border border-sp-green/30 bg-sp-green/10 px-3 py-1 text-sp-green-light">
                Flutter
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================ DETAILS ========================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Pendidikan */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="group flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-[#181818] p-6 transition-colors hover:border-sp-green/30"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sp-green/10 border border-sp-green/20 text-sp-green-light">
                <GraduationCap size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                  Education
                </p>
                <h2 className="text-lg font-bold text-white">
                  Pendidikan Saat Ini
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-white/[0.05] bg-[#121212] p-4 transition-colors group-hover:border-white/10">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                  Sekolah
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  SMKN 8 Malang
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-[#121212] p-4 transition-colors group-hover:border-white/10">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                  Jurusan
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  Rekayasa Perangkat Lunak
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            <Code2 size={14} className="text-sp-green-light" />
            <span>Focus: Web &amp; Mobile Development (Flutter)</span>
          </div>
        </motion.div>

        {/* Nilai Kerja */}
        <Reveal>
          <div className="h-full rounded-2xl border border-white/[0.06] bg-[#181818] p-6 transition-colors hover:border-sp-green/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sp-green/10 border border-sp-green/20 text-sp-green-light">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                  Mindset
                </p>
                <h2 className="text-lg font-bold text-white">Nilai Kerja</h2>
              </div>
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-3"
            >
              {WORK_VALUES.map((val, idx) => (
                <motion.li
                  key={idx}
                  variants={staggerItem}
                  className="group/item flex items-start gap-3.5 rounded-xl border border-white/[0.05] bg-[#121212] p-4 transition-colors hover:border-sp-green/25 hover:bg-[#161616]"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sp-green/10 border border-sp-green/20 font-mono text-[11px] font-bold text-sp-green-light">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm sm:text-[15px] text-zinc-200 leading-snug">
                    {val}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
