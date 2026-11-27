"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NeonLogo } from "./NeonLogo";
import { Phone } from "./Phone";
import { AndroidIcon, AppleIcon } from "./icons";

// Cena de abertura: o logo neon do site encolhe até o tamanho exato do logo
// na splash do app, o iPhone aparece em volta e a splash real começa a tocar.
// Depois a tela de início entra. Tudo guiado pelo scroll.
export function HeroScene() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const reduce = Boolean(ctx.conditions?.reduce);
          const el = root.current!;
          const phone = el.querySelector<HTMLElement>(".hero-phone")!;
          const logo = el.querySelector<HTMLElement>(".hero-logo")!;
          const v = video.current!;
          let played = false;

          // Na splash, a caixa do logo tem ~101,7% da largura do aparelho e fica centralizada.
          const endScale = () => (phone.offsetWidth * 1.017) / logo.offsetWidth;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate(self) {
                if (self.progress > 0.32 && !played) {
                  played = true;
                  v.currentTime = 0;
                  v.play().catch(() => {});
                } else if (self.progress < 0.26 && played) {
                  played = false;
                  v.pause();
                  v.currentTime = 0;
                }
              },
            },
          });

          tl.to(".hero-copy", { autoAlpha: 0, y: reduce ? 0 : -80, duration: 0.2 }, 0).to(
            ".hero-cta",
            { autoAlpha: 0, y: reduce ? 0 : 40, duration: 0.14 },
            0,
          );

          if (reduce) {
            tl.to(logo, { autoAlpha: 0, duration: 0.1 }, 0.2);
          } else {
            tl.to(".hero-logo-pos", { paddingTop: 0, duration: 0.28 }, 0)
              .to(logo, { scale: endScale, duration: 0.28 }, 0)
              .to(logo, { autoAlpha: 0, duration: 0.06 }, 0.3);
          }

          tl.fromTo(phone, { autoAlpha: 0, scale: reduce ? 1 : 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.1 }, 0.22)
            .to(".hero-halo", { opacity: 0.55, duration: 0.2 }, 0.2)
            .to(".hero-home", { autoAlpha: 1, duration: 0.1 }, 0.62)
            .fromTo(
              ".hero-caption",
              { autoAlpha: 0, x: (i) => (reduce ? 0 : i === 0 ? -24 : 24) },
              { autoAlpha: 1, x: 0, duration: 0.12, stagger: 0.03 },
              0.68,
            )
            .to({}, { duration: 0.18 });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="topo"
      className="relative h-[290svh] [--ph:min(74svh,700px,190vw)] [--pw:calc(var(--ph)*0.4782)] [--ls:min(84vw,50svh)]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* luz de estúdio, como na arte do ícone */}
        <div
          aria-hidden
          className="hero-halo pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side_at_50%_62%,rgb(120_116_134/0.32),rgb(154_77_224/0.10)_55%,transparent)]"
        />

        <div className="hero-copy absolute inset-x-0 top-[11svh] z-10 px-4 text-center">
          <p className="label text-violet">Roteiros de viagem com IA</p>
          <h1 className="display mx-auto mt-4 max-w-[14ch] text-[min(clamp(2.4rem,7vw,5.5rem),9.5svh)]">
            Encontre a sua próxima viagem.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-[15px] leading-relaxed text-dim sm:text-lg">
            Você escolhe o destino. A IA monta o roteiro dia a dia.
          </p>
        </div>

        {/* logo: começa grande e abaixo do título, termina do tamanho da splash */}
        <div className="hero-logo-pos absolute inset-0 flex items-center justify-center pt-[24svh]">
          <div className="hero-logo w-[var(--ls)] will-change-transform">
            <NeonLogo className="float h-auto w-full" />
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <Phone className="hero-phone invisible w-[var(--pw)] opacity-0">
            <video
              ref={video}
              src="/media/splash.mp4"
              muted
              playsInline
              preload="auto"
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screens/inicio.jpg"
              alt="Tela de início do Tripfy com destinos sugeridos, como Paris e Tóquio, e roteiros para explorar"
              className="hero-home invisible absolute inset-0 h-full w-full object-cover opacity-0"
            />
          </Phone>
        </div>

        <div
          className="hero-caption invisible absolute top-1/2 hidden w-56 -translate-y-1/2 text-right opacity-0 md:block"
          style={{ right: "calc(50% + var(--pw) / 2 + 3rem)" }}
        >
          <p className="label text-violet">Início</p>
          <p className="mt-2 text-lg leading-snug text-mist">
            Destinos que combinam com você, escolhidos pelo que você curte.
          </p>
        </div>
        <div
          className="hero-caption invisible absolute top-1/2 hidden w-56 -translate-y-1/2 opacity-0 md:block"
          style={{ left: "calc(50% + var(--pw) / 2 + 3rem)" }}
        >
          <p className="label text-violet">Explorar</p>
          <p className="mt-2 text-lg leading-snug text-mist">
            Roteiros prontos de outros viajantes. Gostou? Clone pra você.
          </p>
        </div>

        <div className="hero-cta absolute inset-x-0 bottom-[5svh] z-10 flex flex-wrap justify-center gap-3 px-4">
          <a
            href="#baixar"
            className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <AndroidIcon className="size-5 [--eye:white]" />
            Baixar para Android
          </a>
          <a
            href="#baixar"
            className="flex items-center gap-2 rounded-full border border-white/12 bg-graphite/80 px-5 py-3 text-[15px] font-semibold text-mist backdrop-blur transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <AppleIcon className="size-[18px]" />
            Instalar no iPhone
          </a>
        </div>
      </div>
    </section>
  );
}
