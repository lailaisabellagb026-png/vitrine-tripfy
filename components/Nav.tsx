"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#match", label: "Match" },
  { href: "#comunidade", label: "Comunidade" },
  { href: "#detalhes", label: "Detalhes" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/[0.06] bg-ink/70 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#topo" className="flex items-center gap-2.5" aria-label="Tripfy, voltar ao topo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-128.webp" alt="" className="size-7 rounded-[8px] ring-1 ring-white/10" />
          <span className="font-display text-[17px] font-semibold tracking-tight">Tripfy</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-dim md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-mist">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#baixar"
          className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          Baixar
        </a>
      </nav>
    </header>
  );
}
