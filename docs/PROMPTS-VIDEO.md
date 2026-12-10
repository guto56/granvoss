# Granvoss Conect — Prompts do vídeo do hero (Google Flow)

Jornada escolhida (nº 5): **começa num macro do vidro facetado e termina recuando até o frasco inteiro, centralizado no preto.**

Você vai gerar **2 imagens** e **2 vídeos** (mesma jornada, dois formatos):

| Arquivo | Formato | Uso no site |
|---|---|---|
| `frame-b-frasco.png` | 9:16 | âncora de identidade + último quadro do vídeo |
| `frame-a-macro.png` | 9:16 | primeiro quadro do vídeo + poster |
| `hero-9x16.mp4` | 9:16 vertical | celular |
| `hero-16x9.mp4` | 16:9 horizontal | desktop (recomendado; se não der, uso o 9:16 centralizado no desktop) |

Para o 16:9, gere também `frame-b-frasco-16x9.png` e `frame-a-macro-16x9.png` com os mesmos prompts, trocando só o bloco de enquadramento (indicado abaixo).

---

## Por que a ordem é B → A

A skill manda: nunca gerar as duas imagens de forma independente. Gera-se **uma** âncora e a outra é feita usando a âncora como **referência única**.
No macro, o frasco não aparece inteiro, e esse é exatamente o "erro nº 1" do manual (a IA inventa o produto onde ele não está visível). Por isso, a âncora é o frasco inteiro (frame B, último quadro) e o macro (frame A, primeiro quadro) é derivado dela.

---

## Descrição do frasco (repetir igual em TODOS os prompts)

```
a single luxury perfume bottle of original design: a heavy rectangular crystal-clear glass flacon with 3:4 proportions, a thick polished glass base and finely bevelled vertical facets on the front edges; filled two-thirds with deep translucent amber liquid; a tall faceted cap in matte black stone with a thin brushed-brass collar; a small blank brushed-brass plate centred on the front, completely plain, no engraving, no text, no logo
```

O logo da Granvoss Conect **não** entra no vídeo, porque a IA deforma letras. Ele entra por cima, em HTML, nítido.

---

## PASSO 1 — Frame B (âncora: frasco inteiro)

Ferramenta: geração de imagem do Flow. Proporção **9:16**. Gere no máximo 2 candidatos e escolha 1.

```
Studio product photograph, vertical 9:16. [FRASCO]. The bottle stands upright, centred, occupying about 55% of the frame height, slightly below the centre, on an invisible surface with a faint soft reflection beneath it. Pure black background (#000000), no gradient, no floor line, no horizon, no vignette. Lighting: one narrow warm amber key light from the upper left raking across the bevelled facets, a thin cool-white rim light on the right edge, light passing through the amber liquid so it glows from within. 85mm lens, f/8, the whole bottle in sharp focus, fine film grain. Hyper-realistic luxury perfume campaign, quiet and dramatic. THERE IS ONLY ONE bottle. No text, no letters, no logos, no labels, no captions, no watermark, no props, no hands, no split screen.
```

(substitua `[FRASCO]` pela descrição do frasco acima)

**16:9** — troque a frase de enquadramento por:
`Studio product photograph, horizontal 16:9. [FRASCO]. The bottle stands upright, centred, occupying about 70% of the frame height, with generous empty black space on the left and right.`

**Confira antes de seguir (dê zoom):**
- [ ] Um frasco só, sem reflexo duplicado virando "segundo frasco"
- [ ] Plaquinha de latão lisa, sem letras
- [ ] Fundo preto puro de ponta a ponta (sem cinza, sem degradê)
- [ ] Tampa preta com anel de latão; líquido âmbar

---

## PASSO 2 — Frame A (macro), usando o frame B como ÚNICA referência

Ferramenta: geração de imagem com **uma** imagem de referência (a escolhida no passo 1). Nunca use as candidatas descartadas.

```
The same bottle from the reference, same identity, same shape, same material, same amber liquid, same matte black stone cap and brushed-brass collar, same lighting and same film grain, but now an extreme macro close-up: the camera is a few centimetres from the glass, framing only the upper-left bevelled facet of the flacon where the amber liquid meets the glass, tiny suspended bubbles, warm light refracting into thin golden lines. Shallow depth of field, 100mm macro lens. Every area outside the glass is pure black (#000000). THERE IS ONLY ONE bottle. No text, no letters, no logos, no labels, no captions, no watermark, no split screen.
```

**16:9:** acrescente `horizontal 16:9 composition` no começo e use o `frame-b-frasco-16x9.png` como referência.

**Se algo vier errado** (ex.: apareceu uma letra), não refaça a cena do zero. Faça uma edição mínima usando o próprio frame como referência:
```
Reproduce this exact image with only ONE minimal change: [descreva a mudança, ex.: remove the letters from the brass plate, keep it blank].
```

---

## PASSO 3 — Vídeo (Veo no Flow, modo quadro inicial + quadro final)

- **Quadro inicial:** frame A (macro)
- **Quadro final:** frame B (frasco inteiro)
- **Proporção:** 9:16 (e depois 16:9 com os frames 16:9)
- **Duração:** 5–6 s. Se o Flow só oferecer 8 s, gere em 8 s; eu corto.
- Qualidade máxima disponível (1080p; se houver upscale, use).

```
Single continuous shot, no cuts, no camera cut, no scene change, no transition. The camera starts in an extreme macro on the bevelled glass facet of a luxury perfume bottle and slowly, smoothly dollies back and slightly up in one steady motion at constant speed, easing gently at the end, revealing the whole bottle standing centred on pure black. [FRASCO]. The warm amber key light rakes across the facets as the camera moves and the liquid glows from within; the liquid stays still. No particles, no smoke, no splashes, no flicker. The background stays pure black (#000000) for the entire shot. No text, no letters, no logos, no captions, no watermark, no on-screen graphics. Only one bottle.
```

Se houver campo de prompt negativo:
```
text, letters, logo, watermark, caption, extra bottle, duplicate bottle, hands, people, smoke, particles, camera cut, scene transition, flicker, grey background, gradient background
```

Áudio: indiferente. Eu removo.

**Confira o vídeo:**
- [ ] Um único movimento contínuo, sem corte no meio
- [ ] O frasco no fim é igual ao frame B (tampa, anel, placa lisa)
- [ ] Nenhuma letra aparece em nenhum momento (pause em 3–4 pontos)
- [ ] Fundo preto o tempo todo

---

## O que me enviar

1. `hero-9x16.mp4` e (se gerou) `hero-16x9.mp4`, **o arquivo original baixado do Flow**, sem passar por WhatsApp (ele comprime).
2. As imagens finais: `frame-a-macro.png` e `frame-b-frasco.png` (+ as versões 16:9).

O que eu faço com eles (manual Scroll Cinema, passo 4):
- confiro streams, resolução e aspecto real (`ffmpeg -i ... | grep Stream`)
- corto para 5–6 s e interpolo para 60 fps localmente (`minterpolate`), conferindo 4 quadros seguidos no trecho mais rápido
- gero o master com todo frame = keyframe (`keyint=1`, CRF 18, ≥1920 px no lado maior) e confiro que frames == keyframes
- extraio a sequência de quadros WebP para o canvas (ver plano)
