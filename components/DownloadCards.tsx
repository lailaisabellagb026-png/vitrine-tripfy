"use client";

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { site } from "@/lib/site";
import { AndroidIcon, AppleIcon, ArrowDown, ArrowUpRight } from "./icons";

type Platform = "android" | "ios" | "desktop";

function detect(): Platform {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  // iPadOS se apresenta como Mac; o toque denuncia
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

const noop = () => () => {};
const usePlatform = () => useSyncExternalStore<Platform>(noop, detect, () => "desktop");

function Card(props: {
  icon: ReactNode;
  label: string;
  title: string;
  cta: ReactNode;
  qr: string;
  qrHint: string;
  steps: ReactNode[];
  mine: boolean;
  showQr: boolean;
  first: boolean;
}) {
  return (
    // O destaque roxo segue o mouse: o card em hover acende e o do aparelho
    // detectado apaga enquanto o outro está em foco.
    <article
      className={`group/card relative flex flex-col rounded-[1.75rem] border p-6 transition-[border-color,background-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:border-violet/60 hover:bg-night hover:shadow-[0_0_0_4px_rgb(154_77_224/0.12),0_30px_60px_-30px_rgb(154_77_224/0.55)] sm:p-8 ${
        props.first ? "order-first" : ""
      } ${
        props.mine
          ? "border-violet/60 bg-night shadow-[0_0_0_4px_rgb(154_77_224/0.12)] group-hover/cards:not-hover:border-line group-hover/cards:not-hover:bg-night/60 group-hover/cards:not-hover:shadow-none"
          : "border-line bg-night/60"
      }`}
    >
      {props.mine && (
        <span className="label absolute right-6 top-6 rounded-full bg-violet px-2.5 py-1 text-[10px] text-white sm:right-8 sm:top-8">
          Seu aparelho
        </span>
      )}
      <div className="flex items-center gap-3 text-mist">
        {props.icon}
        <p className="label text-dim">{props.label}</p>
      </div>
      <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em]">{props.title}</h3>

      <div className="mt-6 flex items-center gap-5">{props.cta}</div>

      <ol className="mb-8 mt-8 space-y-3 text-[15px] leading-relaxed text-dim">
        {props.steps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs text-mist transition-colors duration-300 group-hover/card:border-violet group-hover/card:bg-violet group-hover/card:text-white">
              {i + 1}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      {props.showQr && (
        <div className="mt-auto flex items-center gap-5 border-t border-line pt-8">
          <div className="relative size-28 shrink-0 rounded-2xl bg-white p-2.5">
            <div
              className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: props.qr }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon-128.webp"
              alt=""
              className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-md ring-[3px] ring-white"
            />
          </div>
          <p className="text-sm leading-relaxed text-dim">{props.qrHint}</p>
        </div>
      )}
    </article>
  );
}

type FormState = "idle" | "sending" | "done" | "error";

function TestflightForm() {
  const [state, setState] = useState<FormState>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");
    setState("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.testflightInbox}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email,
          _subject: `Tripfy TestFlight: novo pedido (${email})`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === "false") throw new Error();
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-2xl border border-violet/50 bg-violet/10 px-5 py-4 text-[15px] leading-relaxed">
        Pronto! Assim que liberarmos o acesso, o convite do TestFlight chega no seu e-mail.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <label htmlFor="tf-email" className="sr-only">
          E-mail da sua conta Apple
        </label>
        <input
          id="tf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="seu@email.com"
          className="min-w-0 flex-1 rounded-full border border-line bg-ink/60 px-5 py-3 text-[15px] text-white placeholder:text-dim focus:border-violet focus:outline-none"
        />
        <button type="submit" disabled={state === "sending"} className={`${btn} justify-center disabled:opacity-60`}>
          {state === "sending" ? "Enviando..." : "Quero o convite"}
          <ArrowUpRight />
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-3 text-sm text-[#ff8a8a]">
          Não deu para enviar agora. Tente de novo em instantes.
        </p>
      )}
    </form>
  );
}

const btn =
  "inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]";

export function DownloadCards({ apkQr, iosQr }: { apkQr: string; iosQr: string }) {
  const platform = usePlatform();
  const desktop = platform === "desktop";

  return (
    <div className="group/cards mt-14 grid gap-4 md:grid-cols-2">
      <Card
        icon={<AndroidIcon className="size-6 text-[#3ddc84] [--eye:#12171c]" />}
        label={`Android · APK v${site.apkVersion}`}
        title="Android"
        mine={platform === "android"}
        first={platform === "android"}
        showQr={desktop}
        qr={apkQr}
        qrHint="Aponte a câmera do celular Android para baixar direto nele."
        cta={
          <a href={site.apkUrl} className={btn} target="_blank" rel="noopener noreferrer">
            <ArrowDown />
            Baixar APK
          </a>
        }
        steps={[
          "Baixe o arquivo do Tripfy.",
          "Abra o arquivo. Se o Android pedir, permita instalar apps desta fonte.",
          "Toque em Instalar e pronto.",
        ]}
      />
      <Card
        icon={<AppleIcon className="size-6" />}
        label="iPhone · TestFlight"
        title="iPhone"
        mine={platform === "ios"}
        first={platform === "ios"}
        showQr={desktop}
        qr={iosQr}
        qrHint="Aponte a câmera do iPhone para abrir esta página nele."
        cta={<TestflightForm />}
        steps={[
          <>
            Instale o{" "}
            <a
              href={site.testflightAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mist underline decoration-violet decoration-2 underline-offset-4"
            >
              TestFlight
            </a>
            , o app gratuito da Apple para testes.
          </>,
          "Deixe aqui o e-mail da sua conta Apple (o mesmo do iPhone).",
          "Quando o convite chegar, abra o e-mail no iPhone e toque em Ver no TestFlight, depois em Instalar.",
        ]}
      />
    </div>
  );
}
