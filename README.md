# Vitrine Tripfy

Site de divulgação do app Tripfy, com download do APK (Android) e convite do TestFlight (iPhone).

Feito com Next.js (exportação estática), Tailwind CSS e GSAP. Não precisa de servidor: o build gera arquivos HTML/CSS/JS que podem ser hospedados de graça.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Antes de publicar: troque os links

Tudo fica em [`lib/site.ts`](lib/site.ts):

- `apkUrl`: link do APK (hoje aponta para a página de instalação do build no EAS/Expo).
  `https://github.com/USUARIO/REPO/releases/latest/download/tripfy.apk`.
  Ele sempre aponta para a versão mais recente, então o site não precisa mudar a cada atualização.
- `apkVersion`: versão mostrada no card do Android.
- `testflightInbox`: e-mail que recebe os pedidos de convite do TestFlight (via FormSubmit; ative no primeiro e-mail que chegar).
- `url`: o domínio final do site (usado nas prévias de link do WhatsApp/Instagram).
- `contactEmail`: e-mail do rodapé.

Os QR codes são gerados automaticamente a partir desses links no build.

## Publicar de graça (Vercel)

1. Suba esta pasta para um repositório no GitHub.
2. Em https://vercel.com, clique em **Add New → Project** e importe o repositório.
3. Deploy. Sem configuração extra. Para usar um domínio próprio: **Settings → Domains**.

Também funciona em Cloudflare Pages ou Netlify: comando de build `npm run build`, pasta de saída `out`.

## Estrutura

| Arquivo | O que é |
|---|---|
| `components/HeroScene.tsx` | Abertura: o logo neon vira a splash do app dentro do iPhone, guiado pelo scroll |
| `components/NeonLogo.tsx` | Logo redesenhado em SVG, com o ponto de luz em órbita |
| `components/HowItWorks.tsx` | Os 3 passos, com o iPhone fixo trocando de tela |
| `components/Together.tsx` | Match de Viajantes: tela do convite + roteiro que combina os dois |
| `components/Community.tsx` | Salvos, Clonar pra mim e Viagens, em três iPhones |
| `components/Details.tsx` | Lista de recursos e faixa do Tripfy Pro |
| `components/Download.tsx` | Cards de Android/iPhone, QR codes e perguntas frequentes |
| `public/screens/` | Prints do app |
| `public/media/splash.mp4` | Animação de splash do app |
| `assets-src/` + `scripts/gen-assets.mjs` | Fontes dos ícones e da imagem de compartilhamento (`npm run assets` regenera) |

Para trocar prints, substitua os arquivos em `public/screens/` mantendo os nomes (proporção de tela de iPhone, 591×1280 ou maior).
