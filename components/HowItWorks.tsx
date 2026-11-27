"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Phone } from "./Phone";

// Os passos são uma sequência real (é o fluxo do app), por isso viram paradas
// numeradas numa rota, iguais aos marcadores do mapa do Tripfy.
const steps = [
  {
    kicker: "Destino, datas e orçamento",
    title: "Diga para onde e quando.",
    body: "Cidade, país ou região, ida e volta, e quanto quer gastar: econômico, moderado ou premium. Tem algum pedido especial? É só escrever.",
    facts: ["Até 15 dias", "3 faixas de orçamento"],
    screen: "nova-viagem",
    alt: "Tela Nova Viagem com destino Flórida, datas de ida e volta e orçamento moderado",
  },
  {
    kicker: "Gerar Roteiro Mágico",
    title: "A IA monta cada dia.",
    body: "Um toque e a viagem aparece organizada: horários, lugares com avaliação e quem está aberto agora. Filtre por dia e anote o que quiser.",
    facts: ["Dia a dia", "Notas pessoais"],
    screen: "roteiro-lista",
    alt: "Roteiro da Flórida com café da manhã no The Breakfast Spot às 9h, nota 4,7 e aberto agora",
  },
  {
    kicker: "Planejar e Viajar",
    title: "A viagem inteira no mapa.",
    body: "Cada parada vira um ponto numerado, com o caminho entre elas. Salve o roteiro e mande para quem vai junto.",
    facts: ["Mapa com rota", "Salvar e compartilhar"],
    screen: "roteiro-mapa",
    alt: "Mapa da Flórida com as paradas do roteiro numeradas e ligadas por uma rota roxa",
  },
] as const;

type ScreenKey = (typeof steps)[number]["screen"];

function Screens({ active }: { active: ScreenKey }) {
  const roteiro = active === "roteiro-lista" || active === "roteiro-mapa";
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/screens/nova-viagem.jpg"
        alt={steps[0].alt}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${roteiro ? "opacity-0" : "opacity-100"}`}
      />
      {/* O mesmo print serve aos passos 2 e 3: o zoom muda o foco entre lista e mapa */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/screens/roteiro.jpg"
        alt={active === "roteiro-mapa" ? steps[2].alt : steps[1].alt}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
          roteiro ? "opacity-100" : "opacity-0"
        } ${active === "roteiro-mapa" ? "origin-[50%_22%] scale-[1.45]" : "origin-bottom scale-100"}`}
      />
    </>
  );
}

function Pin({ n, on }: { n: number; on: boolean }) {
  return (
    <span
      className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-[15px] font-semibold transition-colors duration-500 ${
        on
          ? "border-white bg-violet text-white shadow-[0_6px_24px_-4px_rgb(154_77_224/0.8)]"
          : "border-line bg-night text-dim"
      }`}
    >
      {n}
    </span>
  );
}

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = root.current!.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        ".route-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".route", start: "top 30%", end: "bottom 70%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="como-funciona" className="relative px-4 py-28 sm:px-6 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="label text-violet">Como funciona</p>
        <h2 className="display mt-4 max-w-[16ch] text-[clamp(2.25rem,5.5vw,4.5rem)]">
          Do destino ao roteiro em três paradas.
        </h2>

        <div className="mt-16 grid gap-10 md:mt-8 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-16 lg:grid-cols-[1fr_24rem]">
          <ol className="route relative">
            {/* trilho da rota, que se preenche com o scroll */}
            <span
              aria-hidden
              className="absolute inset-y-[20vh] left-[20px] hidden w-[3px] rounded bg-line [mask-image:linear-gradient(transparent,#000_15%,#000_85%,transparent)] md:block"
            />
            <span
              aria-hidden
              className="route-fill absolute inset-y-[20vh] left-[20px] hidden w-[3px] origin-top rounded bg-violet [mask-image:linear-gradient(transparent,#000_15%,#000_85%,transparent)] md:block"
            />
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-step={i}
                className="relative pb-20 md:flex md:min-h-screen md:items-center md:pb-0"
              >
                <div className="flex gap-6">
                  <Pin n={i + 1} on={active >= i} />
                  <div className="max-w-md pt-1.5 md:pt-0">
                    <p className="label text-dim">{s.kicker}</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-4 text-[17px] leading-relaxed text-dim">{s.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.facts.map((f) => (
                        <li
                          key={f}
                          className="rounded-full border border-line bg-night px-3 py-1.5 font-mono text-xs text-mist"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                    {/* no celular, cada passo leva o próprio aparelho */}
                    <Phone className="mt-10 w-[min(68vw,16rem)] md:hidden">
                      <Screens active={s.screen} />
                    </Phone>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-[calc(50vh-min(36rem,80vh)/2)]">
              <Phone className="mx-auto h-[min(36rem,80vh)]">
                <Screens active={steps[active].screen} />
              </Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
