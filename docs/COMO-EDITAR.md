# Granvoss Conect: como rodar e editar

## Rodar
```
npm install
npm run dev        # desenvolvimento: http://localhost:3000
npm run build      # gera o site estático em out/
npm start          # serve out/ em http://localhost:3000
```

## Publicado agora
Cloudflare Pages, projeto `granvoss`: https://granvoss.pages.dev

Para atualizar, rode `npm run build` e depois:
```
npx wrangler pages deploy out --project-name=granvoss --branch=main
```

## Publicar (Vercel)
1. Importe o repositório em vercel.com, em New Project. O Next.js é detectado sozinho.
2. Build command: `npm run build`. Output: `out`.
3. Para o domínio próprio: Project → Settings → Domains. Atualize também `url` em `content/site.config.ts`.

## Onde editar
| O quê | Arquivo |
|---|---|
| WhatsApp, e-mail, Instagram, frete grátis, desconto Pix, parcelas, cupons, prazos | `content/site.config.ts` |
| Perfumes (nome, preço, tamanhos, notas, fixação) | `content/products.ts` |
| Coleções | `content/collections.ts` |
| FAQ | `content/faq.ts` |
| Logo (texto do cabeçalho e rodapé) | `components/layout/Wordmark.tsx` |
| Logo sobre a placa dourada do vídeo | `components/home/HeroCinema.tsx` (bloco `logo` e tabela `PLAQUE`) |
| Cores, espaçamentos, tipografia | `styles/tokens.css` |
| Ícones (Phosphor) | `scripts/build-icons.mjs` e depois `node scripts/build-icons.mjs` |

## Fotos dos produtos
1. Coloque as fotos em `source-assets/ai/` seguindo o padrão de nome existente: `<slug>-1` e `<slug>-2`.
2. Rode `npm run images`. Ele recorta em 4:5, gera WebP em 480/820 e os placeholders.

## Vídeo do hero
O vídeo vira uma sequência de quadros em `public/hero/`:
- `d1920`, `d1280`: desktop
- `m828`: mobile

São 190 quadros cada, `000.webp` a `189.webp`. Os posters ficam em `poster-*.webp`.

Para trocar o vídeo, extraia os quadros com ffmpeg. Desktop:
```
ffmpeg -i video.mp4 -vf "fps=190/DURACAO,scale=1920:-2" -c:v libwebp -q:v 72 public/hero/d1920/%03d.webp
```
Repita para `d1280` e para `m828` (use o vídeo 9:16). Depois renomeie os arquivos para começar em 000.

Se a placa dourada mudar de posição no vídeo, ajuste as coordenadas em `PLAQUE` no `HeroCinema.tsx`.

## Pendências para produção
- Fotos reais dos produtos. As atuais foram geradas por IA, para teste.
- Logo final.
- Número real do WhatsApp e e-mail.
- Domínio.
- Revisão jurídica de privacidade e termos.
