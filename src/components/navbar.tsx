"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const CV_URL =
  "https://drive.google.com/file/d/1uvyNX-ytHuyXzFe-2i69lbMiSNVCVopB/view?usp=drivesdk";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-sp-green-light"
      />

      <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/75 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 group-hover:border-sp-green-light transition-colors">
              <Image
                src="/zuroo.jpg"
                alt="Zuhro"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              zuhro<span className="text-sp-green-light">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-[#181818] border border-white/[0.06] rounded-full p-1">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    active
                      ? "bg-[#2a2a2a] text-white shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-sp-green-light hover:scale-105 hover:bg-[#1fdf64] text-black font-bold text-sm transition-transform"
            >
              <FileText size={15} />
              <span>View CV</span>
            </Link>

            <button
              type="button"
              className="md:hidden p-2 rounded-full bg-[#242424] border border-white/[0.06] text-zinc-200 hover:text-white transition cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-white/[0.06] bg-[#121212] overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1.5">
                {LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                        active
                          ? "bg-[#2a2a2a] text-sp-green-light"
                          : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="pt-2">
                  <Link
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-sp-green-light text-black font-bold text-sm"
                  >
                    <FileText size={15} />
                    <span>View CV</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
