import { CalendarIcon, ClockIcon, NoteIcon, ShareIcon, TicketIcon, WalkIcon } from "./icons";

const details = [
  { icon: WalkIcon, title: "Tempo a pé", body: "Quanto falta até a próxima parada, em minutos e quilômetros." },
  {
    icon: ClockIcon,
    title: "Aberto agora",
    body: "Avaliação e horário de cada lugar, para não dar com a porta fechada.",
  },
  { icon: CalendarIcon, title: "Filtro por dia", body: "Veja a viagem toda ou só o Dia 3, com um toque." },
  { icon: NoteIcon, title: "Notas pessoais", body: "Anote reservas, dicas e lembretes dentro do roteiro." },
  { icon: TicketIcon, title: "Ingressos", body: "Compre entradas das atrações pelo GetYourGuide, direto do roteiro." },
  { icon: ShareIcon, title: "Salvar e compartilhar", body: "Guarde seus roteiros e mande para quem vai junto." },
];

export function Details() {
  return (
    <section id="detalhes" className="px-4 py-28 sm:px-6 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="label text-violet">Detalhes</p>
        <h2 className="display mt-4 max-w-[18ch] text-[clamp(2.25rem,5.5vw,4.5rem)]">
          O que faz diferença no meio da viagem.
        </h2>

        <ul className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {details.map(({ icon: Icon, title, body }) => (
            <li key={title} className="border-b border-line py-8 sm:pr-10 lg:py-10">
              <Icon className="size-6 text-violet" />
              <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-dim">{body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-5 rounded-[1.75rem] border border-line bg-night p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <span
            aria-hidden
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-violet font-display text-2xl font-semibold text-white"
          >
            P
          </span>
          <div>
            <p className="font-display text-xl font-semibold tracking-[-0.02em]">
              Comece grátis. Vá de Pro quando quiser.
            </p>
            <p className="mt-1 leading-relaxed text-dim">
              O Tripfy Pro tira os anúncios, libera mais de 2 roteiros e traz o mapa offline. Os planos ficam no app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
