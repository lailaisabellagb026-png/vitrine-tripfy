import QRCode from "qrcode";
import { site } from "@/lib/site";
import { DownloadCards } from "./DownloadCards";

// Os QR codes são gerados no build (server component), então não pesam no JS da página.
async function qr(url: string) {
  return QRCode.toString(url, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "H", // permite o ícone no centro sem quebrar a leitura
    color: { dark: "#0b1014", light: "#ffffff" },
  });
}

const faq = [
  {
    q: "Por que o Tripfy não está na Play Store e na App Store?",
    a: "Estamos em fase de testes. Por enquanto, a instalação é direta: APK no Android e, no iPhone, convite do TestFlight enviado por e-mail.",
  },
  {
    q: "É seguro instalar o APK?",
    a: "Baixe sempre por este site. O Android mostra um aviso porque o app não veio da Play Store, e isso acontece com qualquer APK instalado fora da loja.",
  },
  {
    q: "Quanto tempo demora o convite do iPhone?",
    a: "Assim que liberarmos o seu e-mail no TestFlight, a Apple envia o convite para ele. Abra o e-mail no iPhone e toque em Ver no TestFlight.",
  },
  {
    q: "O TestFlight expira?",
    a: "Cada versão de teste fica disponível por até 90 dias. Quando sai uma nova, o TestFlight avisa e você atualiza com um toque.",
  },
];

export async function Download() {
  const [apkQr, iosQr] = await Promise.all([qr(site.apkUrl), qr(`${site.url}/#baixar`)]);

  return (
    <section id="baixar" className="relative overflow-hidden px-4 py-28 sm:px-6 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(closest-side_at_50%_0%,rgb(154_77_224/0.22),transparent)]"
      />
      <div className="relative mx-auto max-w-5xl">
        <div className="text-center">
          <p className="label text-violet">Baixar</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,7vw,5.5rem)]">Sua próxima viagem começa aqui.</h2>
          <p className="mx-auto mt-6 max-w-lg text-balance text-lg leading-relaxed text-dim">
            O Tripfy ainda não está nas lojas. Você instala direto por aqui, em menos de um minuto.
          </p>
        </div>

        <DownloadCards apkQr={apkQr} iosQr={iosQr} />

        <div className="mx-auto mt-20 max-w-2xl">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium">
                {f.q}
                <span aria-hidden className="text-2xl leading-none text-dim transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-xl leading-relaxed text-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
