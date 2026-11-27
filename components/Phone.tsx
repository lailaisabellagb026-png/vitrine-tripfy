import type { ReactNode } from "react";

// Moldura de iPhone em CSS. A borda é uniforme (3,2% da largura; 1,53% da
// altura, porque inset vertical em % é relativo à altura), então o
// centro da tela coincide com o centro do aparelho, e a tela interna tem a
// mesma proporção dos prints (591x1280).
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[0.4782] rounded-[14%/6.6%] bg-[linear-gradient(150deg,#45444b,#1b1b1f_35%,#121215_70%,#3a3940)] shadow-[0_40px_120px_-30px_rgb(154_77_224/0.45),0_0_0_1px_rgb(255_255_255/0.08)_inset] ${className}`}
    >
      {/* botões laterais */}
      <span aria-hidden className="absolute -left-[1.2%] top-[17%] h-[4%] w-[1.2%] rounded-l-sm bg-[#2b2b30]" />
      <span aria-hidden className="absolute -left-[1.2%] top-[24%] h-[7%] w-[1.2%] rounded-l-sm bg-[#2b2b30]" />
      <span aria-hidden className="absolute -left-[1.2%] top-[33%] h-[7%] w-[1.2%] rounded-l-sm bg-[#2b2b30]" />
      <span aria-hidden className="absolute -right-[1.2%] top-[27%] h-[11%] w-[1.2%] rounded-r-sm bg-[#2b2b30]" />

      <div className="absolute inset-x-[3.2%] inset-y-[1.53%] overflow-hidden rounded-[11%/5.1%] bg-ink">
        {children}
        {/* Dynamic Island */}
        <span
          aria-hidden
          className="absolute left-1/2 top-[1.5%] z-20 h-[3.5%] w-[31%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}

export function Screen({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${className}`} loading="lazy" />
  );
}
