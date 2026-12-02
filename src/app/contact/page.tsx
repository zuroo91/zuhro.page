"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Github,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
  Radio,
} from "lucide-react";
import { gsap } from "@/lib/gsap";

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
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-badge", {
        x: -30,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.from(".contact-title", {
        y: 32,
        opacity: 0,
        duration: 0.65,
        delay: 0.08,
        ease: "power3.out",
      });
      gsap.from(".contact-subtitle", {
        x: 35,
        opacity: 0,
        duration: 0.6,
        delay: 0.14,
        ease: "power3.out",
      });

      // Alternating left/right contact cards with stagger
      gsap.from(".contact-row", {
        x: (i) => (i % 2 === 0 ? -70 : 70),
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-list",
          start: "top 85%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = (e: React.MouseEvent, text: string, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ============================ HEADER =========================== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-spotify-gradient" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sp-green/20 blur-[100px]" />

        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
          <div className="contact-badge flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-sp-green-light mb-3">
            <Radio size={15} />
            <span>Connect</span>
          </div>
          <h1 className="contact-title text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Get In <span className="text-sp-green-light">Touch</span>
          </h1>
          <p className="contact-subtitle mt-2 text-sm sm:text-base text-zinc-400 max-w-xl">
            You can reach me through these platforms
          </p>
        </div>
      </section>

      {/* ======================== CONTACT ROWS ========================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="contact-list max-w-2xl space-y-3.5">
          {CONTACTS.map((item, index) => {
            const Icon = item.icon;
            const isCopied = copiedIdx === index;
            return (
              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#181818] hover:bg-[#242424] border border-white/[0.06] hover:border-sp-green/40 transition-colors duration-300"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#121212] border border-white/[0.06] flex items-center justify-center text-sp-green-light shrink-0 group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                      {item.title}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white group-hover:text-sp-green-light transition-colors truncate">
                      {item.value}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, item.value, index)}
                    className="p-2 rounded-lg bg-[#121212] hover:bg-white/[0.08] border border-white/[0.06] text-zinc-400 hover:text-white transition cursor-pointer"
                    title={`Copy ${item.title}`}
                    aria-label={`Copy ${item.title}`}
                  >
                    {isCopied ? (
                      <Check size={15} className="text-sp-green-light" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                  <span className="w-9 h-9 rounded-full bg-white/[0.05] group-hover:bg-sp-green-light text-zinc-300 group-hover:text-black flex items-center justify-center transition">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
