# Granvoss Conect — Prompts do Google Flow (completos)

Jornada: **começa num macro do vidro facetado e termina recuando até o frasco inteiro, centralizado no preto.**

## Ordem de geração (siga exatamente)

| # | Arquivo para me enviar | Tipo | Formato | Referência |
|---|---|---|---|---|
| 1 | `IMG-01_frameB_9x16.png` | imagem | 9:16 | nenhuma (é a âncora) |
| 2 | `IMG-02_frameA_9x16.png` | imagem | 9:16 | só a IMG-01 |
| 3 | `VID-01_hero_9x16.mp4` | vídeo | 9:16 | início IMG-02, fim IMG-01 |
| 4 | `IMG-03_frameB_16x9.png` | imagem | 16:9 | só a IMG-01 |
| 5 | `IMG-04_frameA_16x9.png` | imagem | 16:9 | só a IMG-03 |
| 6 | `VID-02_hero_16x9.mp4` | vídeo | 16:9 | início IMG-04, fim IMG-03 |

A IMG-03 nasce da IMG-01 para que o frasco seja **o mesmo** no celular e no desktop.

---

## Configuração do Flow

Os nomes podem variar um pouco conforme a versão do Flow. Escolha sempre o equivalente de maior qualidade.

### Imagens (IMG-01 a IMG-04)
| Ajuste | Valor |
|---|---|
| Modelo | o de imagem de maior qualidade (Nano Banana Pro; se não houver, Imagen 4) |
| Proporção | 9:16 (IMG-01, IMG-02) / 16:9 (IMG-03, IMG-04) |
| Saídas por comando | **2** (no máximo 2 candidatas; escolha 1) |
| Referência / ingrediente | nenhuma na IMG-01; **exatamente 1** nas outras (a indicada na tabela) |
| Download | tamanho original / maior resolução disponível, em PNG |

### Vídeos (VID-01 e VID-02)
| Ajuste | Valor |
|---|---|
| Modo | **Frames to Video** (quadro inicial + quadro final) |
| Modelo | **Veo 3.1 – Quality** (não use Fast) |
| Proporção | 9:16 (VID-01) / 16:9 (VID-02) |
| Saídas por comando | 2 (escolha a mais contínua) |
| Duração | a padrão (8 s). Não precisa cortar, eu ajusto para o scroll. |
| Áudio | indiferente, eu removo |
| Download | **Upscaled 1080p** (ou 4K, se aparecer). Nunca a opção GIF ou 720p. |

Não use extensão de cena (Extend), Scenebuilder nem corte: tem que ser um plano único.

---

## 1 · IMG-01 — Frame B, frasco inteiro, 9:16 (âncora)

Referência: **nenhuma**. Proporção 9:16.

```
Studio product photograph, vertical 9:16 composition. A single luxury perfume bottle of original design: a heavy rectangular crystal-clear glass flacon with 3:4 proportions, a thick polished glass base and finely bevelled vertical facets on the front edges; filled two-thirds with deep translucent amber liquid; a tall faceted cap in matte black stone with a thin brushed-brass collar; a small blank brushed-brass plate centred on the front, completely plain, no engraving, no text, no logo. The bottle stands upright, centred horizontally, occupying about 55% of the frame height, slightly below the centre of the frame, on an invisible surface with a faint soft reflection beneath it. Pure black background (#000000) from edge to edge, no gradient, no floor line, no horizon, no vignette, no smoke. Lighting: one narrow warm amber key light from the upper left raking across the bevelled facets, a thin cool-white rim light along the right edge, light passing through the amber liquid so it glows from within. 85mm lens, f/8, the whole bottle in sharp focus, fine film grain. Hyper-realistic luxury perfume campaign photograph, quiet and dramatic. THERE IS ONLY ONE bottle. No text, no letters, no numbers, no logos, no labels, no captions, no watermark, no props, no flowers, no hands, no people, no split screen, no border.
```

Confira com zoom antes de seguir:
- [ ] um frasco só (o reflexo embaixo não pode virar um segundo frasco)
- [ ] placa de latão lisa, sem nenhuma letra
- [ ] tampa preta facetada + anel de latão; líquido âmbar até 2/3
- [ ] fundo preto puro em toda a borda (sem cinza)
- [ ] frasco com espaço em cima e embaixo (não encostando nas bordas)

---

## 2 · IMG-02 — Frame A, macro, 9:16

Referência: **somente a IMG-01 escolhida**. Proporção 9:16.

```
The same bottle from the reference image, same identity, same shape, same crystal-clear glass, same bevelled vertical facets, same deep translucent amber liquid, same tall faceted matte black stone cap with the thin brushed-brass collar, same lighting and same fine film grain, vertical 9:16 composition, but now an extreme macro close-up: the camera is only a few centimetres from the glass, framing only the upper-left bevelled facet of the flacon where the surface of the amber liquid meets the glass wall, with tiny suspended bubbles in the liquid and the warm amber key light refracting through the bevel into thin golden lines. Shallow depth of field, 100mm macro lens, the bevel edge in sharp focus, the rest falling softly out of focus. Every area outside the glass is pure black (#000000). THERE IS ONLY ONE bottle. No text, no letters, no numbers, no logos, no labels, no captions, no watermark, no split screen, no border.
```

Confira:
- [ ] dá para reconhecer o mesmo vidro e o mesmo âmbar da IMG-01
- [ ] nenhuma letra, nenhum segundo objeto
- [ ] preto puro fora do vidro

---

## 3 · VID-01 — vídeo hero, 9:16

Modo Frames to Video. **Quadro inicial: IMG-02. Quadro final: IMG-01.** Proporção 9:16. Veo 3.1 Quality.

```
Single continuous shot, no cuts, no camera cut, no scene change, no transition, no zoom jump. The camera starts in an extreme macro on the upper-left bevelled glass facet of a luxury perfume bottle, where the amber liquid meets the glass, and slowly, smoothly dollies back and slightly up in one steady motion at constant speed, easing gently at the very end, revealing the whole bottle standing upright and centred on pure black. The bottle: a heavy rectangular crystal-clear glass flacon with 3:4 proportions, a thick polished glass base and finely bevelled vertical facets on the front edges; filled two-thirds with deep translucent amber liquid; a tall faceted cap in matte black stone with a thin brushed-brass collar; a small blank brushed-brass plate centred on the front, completely plain, no engraving, no text, no logo. The warm amber key light from the upper left rakes across the facets as the camera moves, a thin cool-white rim light on the right edge, and the liquid glows from within; the liquid stays still, the bottle does not move or rotate, only the camera moves. No particles, no smoke, no splashes, no dust, no flicker, no lens flare bursts. The background stays pure black (#000000) for the entire shot. Photorealistic, luxury perfume commercial. No text, no letters, no numbers, no logos, no captions, no watermark, no on-screen graphics. Only one bottle.
```

Prompt negativo (se houver o campo):
```
text, letters, numbers, logo, watermark, caption, subtitles, extra bottle, duplicate bottle, second bottle, hands, people, smoke, particles, dust, splash, camera cut, scene transition, jump cut, flicker, rotating bottle, grey background, gradient background, vignette
```

Confira (pause em 4 pontos: 0 s, 2 s, 5 s, fim):
- [ ] um único movimento contínuo, sem corte
- [ ] o frasco final é igual ao da IMG-01
- [ ] nenhuma letra aparece em nenhum momento
- [ ] fundo preto o tempo todo

---

## 4 · IMG-03 — Frame B, frasco inteiro, 16:9

Referência: **somente a IMG-01 escolhida**. Proporção 16:9.

```
The same bottle from the reference image, same identity, same shape, same crystal-clear glass, same bevelled vertical facets, same deep translucent amber liquid, same tall faceted matte black stone cap with the thin brushed-brass collar, same small blank brushed-brass plate with no text, same lighting, same lens and same fine film grain, but now recomposed as a horizontal 16:9 studio product photograph: the bottle stands upright, centred, occupying about 70% of the frame height, with generous empty black space on the left and right, on an invisible surface with a faint soft reflection beneath it. Pure black background (#000000) from edge to edge, no gradient, no floor line, no horizon, no vignette. One narrow warm amber key light from the upper left raking across the facets, a thin cool-white rim light along the right edge, the amber liquid glowing from within. THERE IS ONLY ONE bottle. No text, no letters, no numbers, no logos, no labels, no captions, no watermark, no props, no hands, no split screen, no border.
```

Confira: mesmo frasco da IMG-01 (proporção do vidro, tampa, anel, nível do líquido), placa lisa, fundo preto puro.

---

## 5 · IMG-04 — Frame A, macro, 16:9

Referência: **somente a IMG-03 escolhida**. Proporção 16:9.

```
The same bottle from the reference image, same identity, same shape, same crystal-clear glass, same bevelled vertical facets, same deep translucent amber liquid, same tall faceted matte black stone cap with the thin brushed-brass collar, same lighting and same fine film grain, horizontal 16:9 composition, but now an extreme macro close-up: the camera is only a few centimetres from the glass, framing only the upper-left bevelled facet of the flacon where the surface of the amber liquid meets the glass wall, with tiny suspended bubbles in the liquid and the warm amber key light refracting through the bevel into thin golden lines. Shallow depth of field, 100mm macro lens, the bevel edge in sharp focus, the rest falling softly out of focus. Every area outside the glass is pure black (#000000). THERE IS ONLY ONE bottle. No text, no letters, no numbers, no logos, no labels, no captions, no watermark, no split screen, no border.
```

---

## 6 · VID-02 — vídeo hero, 16:9

Modo Frames to Video. **Quadro inicial: IMG-04. Quadro final: IMG-03.** Proporção 16:9. Veo 3.1 Quality.

```
Single continuous shot, no cuts, no camera cut, no scene change, no transition, no zoom jump. Horizontal 16:9. The camera starts in an extreme macro on the upper-left bevelled glass facet of a luxury perfume bottle, where the amber liquid meets the glass, and slowly, smoothly dollies back and slightly up in one steady motion at constant speed, easing gently at the very end, revealing the whole bottle standing upright and centred on pure black with generous empty black space on the left and right. The bottle: a heavy rectangular crystal-clear glass flacon with 3:4 proportions, a thick polished glass base and finely bevelled vertical facets on the front edges; filled two-thirds with deep translucent amber liquid; a tall faceted cap in matte black stone with a thin brushed-brass collar; a small blank brushed-brass plate centred on the front, completely plain, no engraving, no text, no logo. The warm amber key light from the upper left rakes across the facets as the camera moves, a thin cool-white rim light on the right edge, and the liquid glows from within; the liquid stays still, the bottle does not move or rotate, only the camera moves. No particles, no smoke, no splashes, no dust, no flicker, no lens flare bursts. The background stays pure black (#000000) for the entire shot. Photorealistic, luxury perfume commercial. No text, no letters, no numbers, no logos, no captions, no watermark, no on-screen graphics. Only one bottle.
```

Prompt negativo: o mesmo do VID-01.

---

## Consertos (quando algo vier errado)

Nunca refaça a cena do zero e nunca use 2 referências. Use o próprio quadro errado como referência única:

**Apareceu letra na placa:**
```
Reproduce this exact image with only ONE minimal change: remove every letter and mark from the small brass plate on the front of the bottle, leaving it completely plain brushed brass. Keep everything else identical.
```

**Apareceu um segundo frasco ou reflexo duplicado:**
```
Reproduce this exact image with only ONE minimal change: remove the second bottle and any duplicated reflection, THERE IS ONLY ONE bottle. Keep everything else identical.
```

**Fundo cinza ou com degradê:**
```
Reproduce this exact image with only ONE minimal change: make the entire background pure flat black (#000000) from edge to edge, no gradient, no floor line. Keep the bottle and its lighting identical.
```

**Vídeo com corte ou frasco que muda no meio:** gere de novo com o mesmo prompt (é aleatório). Se repetir, me avise: eu ajusto o prompt.

---

## Como me enviar

- Os arquivos originais baixados do Flow, com os nomes da tabela. Não mande pelo WhatsApp, porque ele comprime. Mande aqui no chat ou por um link do Google Drive.
- Pode mandar um por um. Eu confiro cada arquivo (resolução, aspecto real, letras e duplicatas) e digo se está aprovado antes de você gerar o próximo.

Quando os 6 estiverem aprovados, começo a construção.
