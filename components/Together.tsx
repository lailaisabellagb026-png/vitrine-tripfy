"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, Screen } from "./Phone";

// Match de Viajantes: você convida um companheiro e a IA monta um roteiro
// que combina com os dois. O cartão à direita ilustra o resultado.
const people = {
  a: { name: "Alex", color: "#9a4de0", likes: "Gastronomia, arte" },
  b: { name: "Laila", color: "#d9933a", likes: "Praia, vida noturna" },
} as const;

type Who = keyof typeof people;

const plan: { time: string; title: string; who: Who[] }[] = [
  { time: "09:00", title: "Café cubano em Little Havana", who: ["a"] },
  { time: "11:00", title: "Wynwood Walls", who: ["a"] },
  { time: "14:00", title: "Praia em South Beach", who: ["b"] },
  { time: "17:30", title: "Pôr do sol em Key Biscayne", who: ["a", "b"] },
  { time: "20:30", title: "Jantar em Brickell", who: ["a", "b"] },
  { time: "22:30", title: "Rooftop em Brickell", who: ["b"] },
];

const steps = [
  "Crie a viagem e toque em Convidar Companheiro.",
  "Mande o convite. A sala começa assim que seu companheiro entrar.",
  "A IA monta um roteiro que combina com os dois.",
];

function Avatar({ id, className = "size-9" }: { id: Who; className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white ${className}`}
      style={{ background: people[id].color }}
    >
      {people[id].name[0]}
    </span>
  );
}

// O mesmo ∞ que liga os dois viajantes na tela do app
const InfinityMark = () => (
  <svg viewBox="0 0 32 16" className="h-4 w-8 text-violet" aria-hidden>
    <path
      d="M16 8c-2.6-3.6-4.6-5.5-7.2-5.5a5.5 5.5 0 0 0 0 11C11.4 13.5 13.4 11.6 16 8zm0 0c2.6 3.6 4.6 5.5 7.2 5.5a5.5 5.5 0 0 0 0-11C20.6 2.5 18.6 4.4 16 8z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
    />
  </svg>
);

export function Together() {
  const card = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(card.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section id="match" className="px-2 py-4 sm:px-3">
      {/* folha clara com a "alça" das bottom sheets do app */}
      <div className="relative overflow-hidden rounded-[2rem] bg-paper px-4 py-24 text-paper-ink sm:rounded-[2.5rem] sm:px-8 md:py-32">
        <span
          aria-hidden
          className="absolute left-1/2 top-4 h-1.5 w-12 -translate-x-1/2 rounded-full bg-paper-ink/15"
        />

        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="label text-violet-deep">Match de Viajantes</p>
            <h2 className="display mt-4 text-[clamp(2.25rem,5.5vw,4.5rem)]">Uma viagem. O gosto dos dois.</h2>
            <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-paper-ink/65">
              Convide quem vai com você e montem o roteiro juntos. O Tripfy junta o que cada um curte num plano só, sem
              discussão no grupo.
            </p>
          </div>

          <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-[auto_1fr] lg:gap-x-16 xl:grid-cols-[1fr_auto_1fr]">
            <Phone className="mx-auto w-[min(70vw,17rem)] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-[min(40rem,82vh)] lg:w-auto xl:col-start-2 xl:row-span-1">
              <Screen
                src="/screens/match.jpg"
                alt="Tela Match de Viajantes: Alex aguardando o companheiro entrar na viagem para a Flórida, de 6 a 10 de outubro, orçamento moderado"
              />
            </Phone>

            <ol className="mx-auto max-w-sm space-y-6 lg:col-start-2 lg:row-start-1 lg:mx-0 xl:col-start-1 xl:justify-self-end">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-[17px] leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>

            {/* um pedaço do app: o dia montado com o gosto de cada um */}
            <div
              ref={card}
              className="mx-auto w-full max-w-[26rem] rounded-[1.75rem] bg-ink p-5 text-mist shadow-[0_40px_80px_-30px_rgb(23_18_31/0.55)] sm:p-6 lg:col-start-2 lg:row-start-2 lg:mx-0 xl:col-start-3 xl:row-start-1"
            >
              <div className="flex items-center gap-2">
                <Avatar id="a" />
                <InfinityMark />
                <Avatar id="b" />
                <div className="ml-2">
                  <p className="font-display text-[17px] font-semibold leading-tight">Flórida, EUA</p>
                  <p className="text-sm text-dim">Dia 2 · Alex e Laila</p>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-dim">
                {(Object.keys(people) as Who[]).map((id) => (
                  <li key={id} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: people[id].color }} />
                    {people[id].name}: {people[id].likes}
                  </li>
                ))}
              </ul>

              <ol className="mt-5 space-y-2">
                {plan.map((item, i) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-3 rounded-2xl bg-graphite px-4 py-3 transition-[opacity,transform] duration-700 ease-out"
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? "none" : "translateY(10px)",
                      transitionDelay: `${0.15 + i * 0.1}s`,
                    }}
                  >
                    <span className="w-11 font-mono text-[13px] text-dim">{item.time}</span>
                    <span className="flex-1 text-[15px] leading-snug">{item.title}</span>
                    <span className="flex -space-x-1" title={item.who.map((w) => people[w].name).join(" e ")}>
                      {item.who.map((w) => (
                        <span
                          key={w}
                          className="size-3 rounded-full ring-2 ring-graphite"
                          style={{ background: people[w].color }}
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
