"use client";

export default function Footer() {
  return (
    <footer className="w-full mt-16 border-t border-white/[0.06] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="flex items-end gap-[3px] h-6" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="eq-bar w-[3px] h-6 rounded-full bg-sp-green-light"
                  style={{ animationDelay: `${i * 0.16}s` }}
                />
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Now playing: building things for the web
              </p>
              <p className="text-[11px] font-mono text-zinc-500">
                Zuhro · Developer Session
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Zuhro&apos;s page.
            </p>
            <p className="text-[10px] font-mono tracking-wider text-zinc-600 mt-1">
              SMKN 8 MALANG // REKAYASA PERANGKAT LUNAK
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
