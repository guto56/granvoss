# Granvoss Conect — Plano (FASE 2)

**Tipo:** loja de produto físico (perfumes importados do Paraguai: árabes + nicho/grife), envio para todo o Brasil.
**Ação principal:** montar a sacola → enviar o pedido no WhatsApp.
**Tom:** luxo silencioso. **Slogan:** "Do Oriente ao seu pulso." **Idioma:** pt-BR.

---

## 1. Mapa do site

### Global
- **Preloader:** wordmark Granvoss Conect + contador 0–100 ligado ao carregamento dos quadros do hero; sai com uma cortina para cima.
- **Header fixo:** wordmark · Catálogo · Árabes · Nicho e grife · Sobre · busca · sacola (contador) · botão Menu. Some ao rolar para baixo e volta ao rolar para cima.
- **Menu em tela cheia:** links grandes em Cormorant, revelados por linha, + contatos.
- **Gaveta da sacola** (lateral no desktop, de baixo no celular).
- **Banner de cookies LGPD** (só cookies essenciais; aceitar/recusar).
- **Transição entre páginas** (cortina preta + fade, View Transitions com fallback).
- **Footer:** wordmark, slogan, links (Catálogo, Sobre, Originalidade, FAQ, Envio e prazos, Trocas, Contato, Privacidade, Termos), selos (Pix, cartão, envio).

### Home `/`
1. **Hero Scroll Cinema** (480vh, sticky 100svh): vídeo macro → frasco controlado pelo scroll. O mesmo progresso alimenta 3 headlines em sequência ("Do Oriente ao seu pulso." → "Originais, lacrados, com procedência." → "Enviamos para todo o Brasil."), o **detalhe temático** (gota dourada em SVG que se desenha + contador "0 → 100 ml"), a barra de progresso e o CTA "Ver o catálogo" no fim.
2. **Marquee:** "Originais e lacrados · Envio para todo o Brasil · 5% off no Pix · Até 10x sem juros".
3. **Coleções em scroll horizontal:** Árabes, Nicho e grife, Masculino, Feminino, Unissex. Cards com perspectiva; swipe nativo no celular.
4. **Em destaque:** 4–6 perfumes (grid), hover com zoom e troca de foto.
5. **Anatomia do frasco:** frasco 3D (WebGL) fixo no centro, girando com o scroll, com textos passando ao redor (Vidro facetado · Concentração · Atomizador · Tampa). Arrastável.
6. **Pirâmide olfativa** do perfume em destaque: saída, coração e fundo surgindo em camadas no scroll.
7. **Procedência:** 3 provas (lacre original, nota de importação, envio rastreado), com fotos reveladas por clip-path.
8. **Como comprar:** 3 passos (sacola → WhatsApp → rastreio). É uma sequência real, então leva numeração.
9. **Perguntas frequentes** (4) + link para a FAQ.
10. **Fechamento:** frase grande + CTA "Ver o catálogo".

### Catálogo `/catalogo` (+ `/catalogo?c=arabes` etc.)
Título · busca instantânea · filtros (categoria, família olfativa, faixa de preço) · ordenar (destaques, menor preço, maior preço) · grid · estado vazio ("Nenhum perfume com esses filtros" + limpar filtros) · contagem de resultados.

### Produto `/produto/[slug]`
Galeria (2–3 fotos, zoom) · marca · nome · concentração · seletor de ml · preço, preço no Pix e parcelamento · quantidade · "Adicionar à sacola" · "Comprar pelo WhatsApp" · pirâmide olfativa animada · fixação e projeção (barras) · descrição · garantia de procedência · relacionados.

### Finalizar `/finalizar`
Resumo da sacola · nome · cidade/UF · CEP (opcional) · pagamento preferido (Pix/cartão) · cupom · observações → "Enviar pedido no WhatsApp", que abre o WhatsApp com a mensagem formatada (itens, ml, quantidades, subtotal, cupom, total no Pix e no cartão).

### Institucionais
`/sobre` · `/originalidade` · `/faq` · `/envio` · `/trocas` · `/contato` (formulário que vira mensagem no WhatsApp) · `/privacidade` · `/termos` · `404`.

---

## 2. Design system

### Cores (`:root`)
| Token | Hex | Uso |
|---|---|---|
| `--c-black` | `#000000` | fundo do site e do hero (igual ao vídeo) |
| `--c-surface` | `#0E0D0C` | cards, gaveta, inputs |
| `--c-surface-2` | `#171513` | hover de superfície, menu |
| `--c-line` | `#2A2622` | bordas e divisórias |
| `--c-text` | `#EDE6DA` | texto principal (contraste 16:1) |
| `--c-text-muted` | `#A39A8C` | texto secundário (7,6:1) |
| `--c-accent` | `#C8A06A` | âmbar oud: CTAs, destaques, foco (8,8:1) |
| `--c-accent-hi` | `#DDB883` | hover do destaque |
| `--c-accent-lo` | `#8A6A3F` | traços, barras vazias |
| `--c-success` | `#9DBF9F` | confirmação |
| `--c-error` | `#E08A76` | erro |
Grão: SVG noise a 4% de opacidade, fixo, fora do hero.

### Tipografia (self-hosted via `next/font`)
- **Cormorant Garamond** 300/400/500 + itálico: títulos, preços grandes, nome do produto.
- **Manrope** 400/500/600: texto, UI, botões.

| Token | Tamanho | Altura de linha | Tracking |
|---|---|---|---|
| `display` | clamp(56px, 10vw, 160px) | 0.9 | -0.02em |
| `h1` | clamp(44px, 6.5vw, 104px) | 0.95 | -0.02em |
| `h2` | clamp(36px, 4.5vw, 68px) | 1.0 | -0.015em |
| `h3` | clamp(26px, 2.6vw, 38px) | 1.1 | -0.01em |
| `h4` (Manrope 500) | 20px | 1.3 | 0 |
| `body-lg` | 18px | 1.65 | 0 |
| `body` | 16px | 1.6 | 0 |
| `small` | 14px | 1.5 | 0.005em |
| `micro` | 12px | 1.4 | 0.06em |
Texto corrido com no máximo 62ch. Números com `tabular-nums`.

### Espaçamento (grade de 8 px)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192`
Respiro de seção: clamp(96px, 12vw, 192px). Container de no máximo 1440 px; margens laterais de 20 / 32 / 48 / 64 px (390 / 768 / 1024 / 1440+). Grid de 4 / 8 / 12 colunas.

### Raios
`--r-0: 0` (fotos) · `--r-sm: 2px` (botões, inputs) · `--r-md: 6px` (cards, gaveta) · `--r-pill: 999px` (chips, contador da sacola).

### Sombras e luz (tema escuro)
- `--shadow-overlay: 0 0 0 1px var(--c-line), 0 32px 96px rgba(0,0,0,.7)`: gaveta, menu, toast
- `--glow-accent: 0 0 48px rgba(200,160,106,.16)`: só no CTA principal e no 3D

### Movimento (tokens)
| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | entradas de UI, hover, press |
| `--ease-in-out` | `cubic-bezier(.77,0,.175,1)` | movimento na tela, cortina de página |
| `--ease-drawer` | `cubic-bezier(.32,.72,0,1)` | gaveta, menu |
| `--ease-reveal` | `cubic-bezier(.16,1,.3,1)` | revelação de texto e imagem |
| `--d-press` | 120ms | `:active` scale(.97) |
| `--d-fast` | 180ms | hover, cor, tooltip |
| `--d-base` | 240ms | filtros, dropdown, chips |
| `--d-drawer` | 480ms abre / 320ms fecha | gaveta, menu |
| `--d-reveal` | 900ms | linhas de texto, clip-path |
| `--d-page` | 600ms | transição de página |
| `--stagger` | 60ms (40–80 não uniforme) | listas e linhas |

---

## 3. Animações por seção

| Seção | Animação | Gatilho | Duração | Easing |
|---|---|---|---|---|
| Preloader | contador 0–100 + wordmark letra a letra; cortina sobe | load / quadros carregados | 1,2–6 s (fallback de 6 s) / saída 800ms | reveal / in-out |
| Header | esconde/mostra | direção do scroll | 320ms | out |
| Hero | quadros do vídeo | scroll (p 0→1) | atrelado ao scroll, suavização lerp 0.14 | — |
| Hero | 3 headlines (máscara por linha + blur 4px→0) | faixas de p (0–.3, .35–.65, .7–1) | atrelado | — |
| Hero | gota SVG se desenha + contador ml + barra | p | atrelado | — |
| Hero | entrada do 1º título e do "role para descobrir" | após o preloader | 900ms, stagger 60 | reveal |
| Marquee | loop contínuo; desacelera no hover | sempre | 40 s/volta | linear (movimento constante) |
| Coleções | scroll horizontal preso (desktop) | scroll | atrelado | — |
| Coleções | cards com perspectiva (rotateY ±8° conforme posição na faixa + hover leve) | scroll / ponteiro | atrelado / 240ms | out |
| Títulos de seção | linhas sobem de trás da máscara | entrar na tela (uma vez) | 900ms, stagger 60 | reveal |
| Destaques | hover: card sobe 2px, foto 1.03, troca para 2ª foto (crossfade + blur 2px) | hover (só com mouse) | 240ms / 400ms | out |
| Anatomia 3D | frasco gira 0→360° e a câmera aproxima; 4 textos entram e saem | scroll (sticky 300vh) + arraste | atrelado / mola no arraste | — |
| Pirâmide | 3 camadas (fundo → coração → saída) sobem + linhas finas se desenham | scroll | atrelado | — |
| Procedência | fotos reveladas por clip-path de baixo para cima + parallax 6% | entrar na tela / scroll | 1100ms | reveal |
| Botões | press scale(.97); magnético até 6px nos CTAs (desktop) | active / ponteiro | 120ms / mola | out |
| Links | sublinhado se desenha (scaleX 0→1 a partir da esquerda) | hover/focus | 240ms | out |
| Adicionar à sacola | botão: "Adicionar" → spinner → "Na sacola ✓"; miniatura voa até o ícone; contador pulsa | clique | 600ms total | out / in-out |
| Gaveta / menu | entra da lateral / de baixo; fundo escurece | clique / Esc | 480 / 320ms | drawer |
| Toast | entra de baixo, sai mais rápido | evento | 400 / 240ms | out |
| Barras fixação/projeção | preenchem (scaleX) | entrar na tela | 900ms | reveal |
| Transição de página | cortina preta cobre → troca → descobre | navegação | 600ms | in-out |

**Reduced motion:** a altura do hero é mantida (regra da skill) e o vídeo continua respondendo ao scroll, porque é controlado pelo usuário. Revelações viram fade de 200ms; sem parallax, sem marquee (fica parado), sem magnético, sem perspectiva; o 3D vira quadro estático girado pelo arraste.

**Celular:** rolagem nativa (sem Lenis), coleções em swipe nativo com scroll-snap, 3D com DPR 1,25 e menos reflexos, sem magnético, hover vira press.

---

## 4. Stack, bibliotecas e pastas

- **Next.js 15** (App Router, `output: 'export'`, TypeScript), **React 19**
- **Tailwind CSS v4** (tokens no `:root` mapeados no `@theme`)
- **GSAP 3 + ScrollTrigger + SplitText** (scroll, revelações), **Lenis** (smooth scroll, só desktop)
- **three + @react-three/fiber + @react-three/drei** (frasco 3D, `MeshTransmissionMaterial`), carregado só quando a seção se aproxima
- **motion** (gaveta, toasts e saídas com `AnimatePresence`)
- **zustand** (sacola persistida no localStorage)
- **Phosphor Icons** (peso Light): uma única biblioteca de ícones
- **sharp** (script de otimização: WebP/AVIF em 3 tamanhos + placeholder blur)
- **Playwright** (testes e screenshots), **Lighthouse** (auditoria)
- Hospedagem: **Vercel** + domínio próprio

```
granvoss/
├─ app/
│  ├─ layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts
│  ├─ catalogo/page.tsx
│  ├─ produto/[slug]/page.tsx
│  ├─ finalizar/page.tsx
│  └─ sobre/ originalidade/ faq/ envio/ trocas/ contato/ privacidade/ termos/
├─ components/
│  ├─ ui/        Button Input Select Chip Checkbox Drawer Toast Icon Img Price Skeleton
│  ├─ layout/    Header Menu Footer CookieBanner Preloader PageTransition SmoothScroll Grain
│  ├─ home/      HeroCinema Marquee Collections Featured Anatomy3D Pyramid Provenance HowToBuy FaqTeaser Closing
│  ├─ catalog/   SearchBar Filters ProductGrid ProductCard EmptyState
│  ├─ product/   Gallery SizeSelector BuyBox Pyramid PerformanceBars Related
│  ├─ cart/      CartDrawer CartItem CouponField FreeShippingBar
│  └─ three/     Bottle.tsx BottleScene.tsx
├─ content/      site.config.ts (WhatsApp, frete grátis, % Pix, parcelas, cupons)
│                products.ts  collections.ts  faq.ts  pages/*.md
├─ lib/          cart-store.ts  whatsapp.ts  format.ts  motion.ts  scroll-progress.ts
├─ styles/       tokens.css  globals.css
├─ public/
│  ├─ hero/      desktop/0001.webp…  mobile/0001.webp…  hero.mp4  poster-*.webp
│  ├─ products/  <slug>-1.webp  <slug>-2.webp …
│  └─ og/  fonts/
├─ scripts/      process-video.sh  optimize-images.mjs  generate-photos.mjs  qa/*.mjs
└─ docs/         PLANO.md  PROMPTS-VIDEO.md  COMO-EDITAR.md
```

---

## 5. Vídeo no scroll: implementação

**Método escolhido: sequência de quadros WebP desenhada em `<canvas>`.** O MP4 com `keyint=1` da skill fica como master e fallback.

**Por que canvas no iPhone:**
- No Safari do iOS, cada `video.currentTime = x` é um seek assíncrono. Com scroll rápido, os seeks enfileiram e o Safari descarta quadros: dá o "engasgo".
- No Modo Pouca Energia, o iOS ignora `preload="auto"` e pode não carregar o vídeo até haver interação.
- Decodificar um quadro 1080p all-intra a cada evento de scroll compete com a rolagem.
- Com a sequência, cada quadro já é um `ImageBitmap` decodificado: `drawImage` é instantâneo, exato no quadro, igual em todo navegador e não depende de codec.

**Pipeline (ffmpeg, local):**
1. `ffmpeg -i bruto.mp4 | grep Stream`: confere resolução, fps e aspecto reais.
2. Corta para 5–6 s → `minterpolate` para 60 fps → confere 4 quadros seguidos no trecho mais rápido.
3. Master `keyint=1` (CRF 18, ≥1920 px no lado maior, `+faststart`, sem áudio) → confere frames == keyframes.
4. Sequência: **desktop** 16:9 1920×1080, 160 quadros, WebP q72 (~70 KB/quadro ≈ 11 MB); **celular** 9:16 828×1472, 120 quadros, WebP q70 (~40 KB/quadro ≈ 5 MB).
5. Poster = quadro 1 (frame A) em WebP com blur, inline no HTML.

**Carregamento sem travar a primeira tela:**
- O poster aparece na hora.
- O preloader carrega primeiro 1 a cada 8 quadros (≈15–20 arquivos) e libera a tela em ~1–2 s, com fallback de 6 s.
- O restante carrega em segundo plano com `createImageBitmap` (decodificação fora da thread principal), em lotes por prioridade a partir da posição atual. Se faltar um quadro, desenha o carregado mais próximo.
- Rede lenta (`saveData` ou 2G/3G): só a sequência reduzida.

**Binding:**
- Seção com 480vh e `div` sticky de 100svh; o fundo é `#000`, igual ao vídeo.
- `p = clamp(-rect.top / (altura - innerHeight), 0, 1)` via `getBoundingClientRect`, em rAF, com suavização lerp. O helper é declarado antes do bind; leitura de `readyState`/estado inicial no bind; `apply()` direto se `document.hidden`.
- Canvas com cálculo de "cover" (desktop) e "contain + preto" (se só houver o 9:16 no desktop), DPR limitado a 2, redimensionado no resize.
- O mesmo `p` alimenta: quadro atual, as 3 headlines, a gota SVG (`strokeDashoffset`), o contador de ml e a barra.
- Reduced motion **não** encolhe a altura.

---

## 6. Fotos de produto (IA)

Cloudflare Workers AI, `@cf/black-forest-labs/flux-2-klein-9b` (qualidade máxima, como pedido). Antes de gerar, pesquiso os modelos e o custo em neurons; se estourar o limite diário, eu aviso.
São 2 fotos por perfume: frente e 3/4, fundo preto, luz lateral âmbar. São **frascos autorais inspirados no estilo de cada perfume, sem marca de terceiros**: fotos de produto real com logo de outra empresa gerado por IA seriam falsas. Elas ficam marcadas como provisórias até você mandar as fotos reais.
Catálogo de exemplo: 16 perfumes reais populares (árabes + nicho/grife), com notas, ml, concentração, fixação e projeção, e preços estimados de R$ 250–1.500, editáveis em `content/products.ts`.

## 7. Configuração de exemplo (`content/site.config.ts`)
WhatsApp fictício `55 00 00000-0000` · frete grátis acima de R$ 499 · 5% off no Pix · até 10x sem juros · cupom `BEMVINDO10`.
