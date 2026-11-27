// Gera ícones e imagem de compartilhamento (OG) a partir de assets-src/.
// Rode com: npm run assets
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const src = new URL("../assets-src/", import.meta.url);
const pub = new URL("../public/", import.meta.url);
const app = new URL("../app/", import.meta.url);

await mkdir(pub, { recursive: true });

const icon = sharp(fileURLToPath(new URL("icon.png", src)));

await icon.clone().resize(512).png().toFile(fileURLToPath(new URL("icon.png", app)));
await icon.clone().resize(180).png().toFile(fileURLToPath(new URL("apple-icon.png", app)));
await icon.clone().resize(128).webp({ quality: 90 }).toFile(fileURLToPath(new URL("icon-128.webp", pub)));

// OG 1200x630: logo com borda esfumada sobre fundo escuro + texto
const W = 1200;
const H = 630;
const L = 620;

const feather = Buffer.from(
  `<svg width="${L}" height="${L}"><defs><radialGradient id="g" cx="50%" cy="50%" r="50%">
    <stop offset="62%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/>
  </radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`
);

const logo = await sharp(fileURLToPath(new URL("logo.webp", src)))
  .resize(L)
  .composite([{ input: feather, blend: "dest-in" }])
  .png()
  .toBuffer();

const bg = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="r" cx="72%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#2a2a30"/><stop offset="100%" stop-color="#0a0b0f"/>
    </radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#r)"/>
    <text x="80" y="290" font-family="Poppins, Segoe UI, Arial" font-weight="700" font-size="112" fill="#ffffff" letter-spacing="-3">Tripfy</text>
    <text x="84" y="360" font-family="Segoe UI, Arial" font-size="38" fill="#cfc8dc">Encontre a sua próxima viagem</text>
    <text x="84" y="440" font-family="Consolas, monospace" font-size="24" fill="#a77bea" letter-spacing="2">ROTEIROS COM IA · ANDROID E iPHONE</text>
  </svg>`
);

await sharp(bg)
  .composite([{ input: logo, left: W - L + 40, top: Math.round((H - L) / 2) }])
  .jpeg({ quality: 86 })
  .toFile(fileURLToPath(new URL("og.jpg", pub)));

console.log("assets ok");
