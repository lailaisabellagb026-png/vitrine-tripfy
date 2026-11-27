"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Phone, Screen } from "./Phone";

const shots = [
  {
    src: "/screens/salvos.jpg",
    label: "Salvos",
    text: "Lugares e roteiros que você quer guardar.",
    alt: "Tela Salvos com roteiros de Campos do Jordão e Dublin",
    side: -1,
  },
  {
    src: "/screens/comunidade.jpg",
    label: "Clonar pra mim",
    text: "O roteiro de outro viajante vira seu com um toque.",
    alt: "Roteiro de 3 dias em Campos do Jordão com o botão Clonar pra mim, horários, avaliações e tempo a pé entre as paradas",
    side: 0,
  },
  {
    src: "/screens/viagens.jpg",
    label: "Viagens",
    text: "Seus roteiros e matches, sincronizados na sua conta.",
    alt: "Tela Viagens com a viagem para a Flórida e as abas Todos e Matches",
    side: 1,
  },
];

export function Community() {
  const root = useRef<HTMLElement>(null);

  // No desktop, os aparelhos laterais começam escondidos atrás do central e se abrem com o scroll.
  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".shot-side", {
          xPercent: (i) => (i === 0 ? 70 : -70),
          scale: 0.9,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: { trigger: ".shots", start: "top 85%", end: "center 55%", scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="comunidade" className="overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="label text-violet">Comunidade</p>
        <h2 className="display mx-auto mt-4 max-w-[16ch] text-[clamp(2.25rem,5.5vw,4.5rem)]">
          Achou um roteiro bom? Clone pra você.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-dim">
          Explore viagens montadas por outros viajantes, salve as que inspiram e toque em Clonar pra mim para ter a sua
          versão.
        </p>
      </div>

      <div className="shots mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[18vw] pb-4 [scrollbar-width:none] md:mt-20 md:items-end md:justify-center md:gap-10 md:overflow-visible md:px-6 [&::-webkit-scrollbar]:hidden">
        {shots.map((s) => (
          <figure
            key={s.src}
            className={`shrink-0 snap-center ${s.side === 0 ? "relative z-10 order-first md:order-none" : "shot-side"}`}
          >
            <Phone
              className={`w-[64vw] md:w-auto ${s.side === 0 ? "md:h-[min(40rem,78vh)]" : "md:h-[min(34rem,66vh)]"}`}
            >
              <Screen src={s.src} alt={s.alt} />
            </Phone>
            <figcaption className="mx-auto mt-6 max-w-[15rem] text-center">
              <p className="font-display text-lg font-semibold tracking-[-0.02em]">{s.label}</p>
              <p className="mt-1 text-[15px] leading-snug text-dim">{s.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
