"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
  Radio,
} from "lucide-react";
import {
  staggerContainer,
  staggerItem,
} from "@/components/motion";

const CONTACTS = [
  {
    icon: Mail,
    title: "Email",
    value: "zuhro91.45@gmail.com",
    link: "mailto:zuhro91.45@gmail.com",
  },
  {
    icon: Github,
    title: "GitHub",
    value: "github.com/zuroo91",
    link: "https://github.com/zuroo91",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+62 895-1039-0661",
    link: "tel:+6289510390661",
  },
];

export default function ContactPage() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (e: React.MouseEvent, text: string, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <div className="w-full">
      {/* ============================ HEADER =========================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <Radio size={15} />
            <span>Connect</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none"
          >
            Get In <span className="text-sp-green-light">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl"
          >
            You can reach me through these platforms
          </motion.p>
        </div>
      </section>

      {/* ============================ ROWS ============================= */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-3"
        >
          {CONTACTS.map((item, index) => {
            const Icon = item.icon;
            const isCopied = copiedIdx === index;
            return (
              <motion.a
                key={item.title}
                variants={staggerItem}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#181818] p-4 sm:p-5 transition-all duration-300 hover:bg-[#242424] hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sp-green/10 border border-sp-green/20 text-sp-green-light transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                      {item.title}
                    </p>
                    <p className="mt-0.5 break-all text-sm sm:text-base font-semibold text-white group-hover:text-sp-green-light transition-colors">
                      {item.value}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, item.value, index)}
                    className="p-2 rounded-full bg-[#121212] border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-[#2e2e2e] transition cursor-pointer"
                    title={`Copy ${item.title}`}
                    aria-label={`Copy ${item.title}`}
                  >
                    {isCopied ? (
                      <Check size={15} className="text-sp-green-light" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-zinc-300 transition-colors group-hover:bg-sp-green-light group-hover:text-black">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sp-green-light animate-pulse" />
          <span>Open to collaborate — Malang, Indonesia</span>
        </motion.div>
      </section>
    </div>
  );
}
