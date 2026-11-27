// Logo do Tripfy redesenhado em SVG para ficar nítido em qualquer tamanho.
// Mesma geometria do ícone do app (caixa 1024x1024): o pin com o anel em órbita.
// O anel é dividido em metade de trás (desenhada antes do pin) e metade da
// frente (desenhada depois), e um ponto de luz percorre as duas em sequência.

const CX = 505;
const CY = 458;
const RX = 462;
const RY = 118;
const TILT = -18;

const ringBack = `M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`;
const ringFront = `M ${CX + RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY}`;
const bandBack = `M ${CX - RX + 44} ${CY + 6} A ${RX - 44} ${RY - 30} 0 0 1 ${CX + RX - 44} ${CY + 6}`;
const bandFront = `M ${CX + RX - 44} ${CY + 6} A ${RX - 44} ${RY - 30} 0 0 1 ${CX - RX + 44} ${CY + 6}`;
const pin = "M 512 835 L 310.8 576.6 A 255 255 0 1 1 713.2 576.6 Z";

export function NeonLogo({ className = "", animated = true }: { className?: string; animated?: boolean }) {
  const ring = (d: string, band: string, pulseClass: string) => (
    <g transform={`rotate(${TILT} ${CX} ${CY})`}>
      <path d={band} stroke="#fff" strokeOpacity="0.22" strokeWidth="3" fill="none" />
      <path d={d} stroke="#fff" strokeOpacity="0.35" strokeWidth="18" fill="none" filter="url(#tf-soft)" />
      <path d={d} stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
      {animated && (
        <path
          d={d}
          pathLength={100}
          className={pulseClass}
          stroke="#fff"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray="12 200"
          strokeDashoffset="12"
          fill="none"
          filter="url(#tf-glow)"
        />
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 1024 1024" className={className} role="img" aria-label="Logo do Tripfy">
      <defs>
        <filter id="tf-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="a" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="a" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="tf-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="tf-violet" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {ring(ringBack, bandBack, "orbit-back")}

      <g className={animated ? "pin-breathe" : undefined} fill="none" strokeLinejoin="round">
        <path d={pin} stroke="#9a4de0" strokeWidth="26" filter="url(#tf-violet)" opacity="0.9" />
        <circle cx="512" cy="422" r="168" stroke="#9a4de0" strokeWidth="26" filter="url(#tf-violet)" opacity="0.9" />
        <path d={pin} stroke="#eadcff" strokeWidth="9" />
        <circle cx="512" cy="422" r="168" stroke="#eadcff" strokeWidth="9" />
      </g>

      {ring(ringFront, bandFront, "orbit-front")}
    </svg>
  );
}
