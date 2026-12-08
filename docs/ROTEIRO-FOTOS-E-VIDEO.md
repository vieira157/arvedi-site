# Roteiro de fotografia e vídeo – home

Versão: 2026-12-08 · Para: Marketing/Comunicação da Arvedi Metalfer Brasil e fotógrafo/videomaker.

A home já está pronta para receber as imagens: cada espaço tem proporção reservada (a página não
"pula" quando a imagem carrega) e o site gera sozinho as versões otimizadas (AVIF/WebP, vários tamanhos).
Basta entregar os arquivos nas especificações abaixo.

## 1. Regras obrigatórias

1. **Somente registros reais da Arvedi**, da planta de Salto (SP) e dos produtos fabricados nela.
   Proibido: banco de imagens, imagem ou vídeo gerado por IA, montagem que mostre algo que não existe.
   Ajustes permitidos: cor, exposição, recorte e remoção de poeira/reflexo.
2. **Sem texto dentro da imagem** (títulos, selos, logotipos aplicados). O texto fica no site.
3. **Confidencialidade:** nenhuma peça, desenho técnico, etiqueta ou marca de cliente identificável.
   Na dúvida, fotografe produto genérico ou desfoque.
4. **Pessoas:** só com autorização de uso de imagem assinada; todos com os EPIs exigidos pela área.
5. **Segurança:** captação acompanhada pela área responsável, sem interromper a produção nem entrar em
   zona de risco. Drone só com operador habilitado e as autorizações exigidas.
6. **Normas e certificações:** marcação de norma no tubo só pode aparecer se for a marcação real daquele
   produto. Nenhuma imagem deve sugerir certificação de produto (NBR 5580/5590) antes da validação do escopo.

## 2. Lista de imagens da home

A proporção é a do espaço no site. Entregue com folga ao redor do assunto principal: o site recorta.

| Código | Onde aparece                       | Proporção | Resolução mínima | Cena                                                                                                     | Observação de recorte                                                      |
| ------ | ---------------------------------- | --------- | ---------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| H1     | Hero (topo da página)              | 4:3       | 2400 × 1800      | Close de tubos trefilados ou ERW (feixe, extremidades ou superfície), luz industrial, fundo sem poluição | No celular vira 16:9: manter o assunto na faixa central (≈ 75 % da altura) |
| P1     | Card "Tubos trefilados a frio"     | 4:3       | 1600 × 1200      | Feixe ou extremidades de tubos trefilados                                                                | P1 a P4: mesmo fundo, luz, ângulo e distância                              |
| P2     | Card "Tubos soldados ERW"          | 4:3       | 1600 × 1200      | Tubos ERW redondos, quadrados e retangulares juntos                                                      | Idem                                                                       |
| P3     | Card "Tubos para caldeiras…"       | 4:3       | 1600 × 1200      | Tubos longos para caldeiras/trocadores (sem equipamento de cliente)                                      | Idem                                                                       |
| P4     | Card "Peças tubulares sob desenho" | 4:3       | 1600 × 1200      | Peça semiacabada genérica (corte, dobra ou usinagem), sem desenho de cliente                             | Idem                                                                       |
| G1     | Bloco "Grupo Arvedi"               | 16:9      | 2400 × 1350      | Vista externa ou aérea da planta de Salto                                                                | Sem placas de terceiros; céu limpo, se possível                            |

**Para páginas internas futuras (não usadas na home):** laboratório e ensaios (M9), linhas de
trefilação e solda ERW, expedição, equipe técnica.

**Entrega das fotos:** arquivo original (RAW ou JPEG na maior qualidade), espaço de cor sRGB, sem marca
d'água, com nome no padrão `H1-hero.jpg`, `P1-trefilados.jpg` etc., e uma frase descrevendo o que a foto
mostra (vira o texto alternativo para leitores de tela).

## 3. Vídeo curto do hero (opcional)

Vídeo **decorativo**, sem som, em loop, exibido no lugar da foto H1 em telas a partir de 768 px.

| Item     | Especificação                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------- |
| Cena     | Um único plano de produção: tubos avançando na linha, trefilação ou solda ERW (sem rosto identificável) |
| Duração  | 8 a 12 segundos                                                                                         |
| Câmera   | Tripé, sem zoom nem movimento brusco; ação contínua, para o fim emendar no início sem "salto"           |
| Captação | 4K ou 1080p, 25 ou 30 quadros/s, proporção final 4:3 (captar com folga lateral)                         |
| Áudio    | Nenhum (a faixa de som é removida)                                                                      |
| Proibido | Texto, logotipo aplicado, transições, cortes, câmera lenta exagerada, cenas encenadas como reais        |
| Entrega  | Arquivo master (ProRes ou H.264 de alta taxa) + aprovação de Comunicação e da área filmada              |

**Versões geradas para o site (a partir do master):**

| Arquivo                            | Uso                                                   | Tamanho     | Limite de peso  |
| ---------------------------------- | ----------------------------------------------------- | ----------- | --------------- |
| `hero-1600.webm` / `hero-1600.mp4` | Telas a partir de 1024 px                             | 1600 × 1200 | até 2,5 MB cada |
| `hero-960.webm` / `hero-960.mp4`   | Telas de 768 a 1023 px                                | 960 × 720   | até 1 MB cada   |
| `hero-poster.jpg`                  | Pôster (primeiro quadro), celular, movimento reduzido | 1600 × 1200 | até 250 KB      |

Comandos de referência (ffmpeg), a partir de `master.mov` já recortado em 4:3:

```bash
ffmpeg -i master.mov -an -vf scale=1600:1200 -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 hero-1600.webm
```

```bash
ffmpeg -i master.mov -an -vf scale=1600:1200 -c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart hero-1600.mp4
```

```bash
ffmpeg -i master.mov -an -vf scale=960:720 -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 hero-960.webm
```

```bash
ffmpeg -i master.mov -an -vf scale=960:720 -c:v libx264 -pix_fmt yuv420p -crf 28 -movflags +faststart hero-960.mp4
```

```bash
ffmpeg -i hero-1600.mp4 -frames:v 1 -q:v 3 hero-poster.jpg
```

Se algum arquivo passar do limite de peso, aumente o `-crf` (menor qualidade) ou encurte o trecho.

### Como o vídeo se comporta no site (já implementado)

- O pôster aparece primeiro e é o elemento principal da carga da página; o vídeo só começa a baixar
  depois que a página terminou de carregar.
- **Não toca** em celulares (abaixo de 768 px), para quem ativou "reduzir movimento" no sistema, com
  economia de dados ou em rede 2G: nesses casos fica só o pôster.
- Botão "Pausar vídeo"/"Reproduzir vídeo" sobre o vídeo; pausa sozinho fora da tela.
- Sem som, sem controles nativos, oculto para leitores de tela (é decorativo; a informação está no texto).
- Se os arquivos falharem, o vídeo some e o pôster permanece.

## 4. Como inserir no site

1. **Fotos:** salve a versão de trabalho em `public/images/` e preencha `image: { src, width, height,
alt }` no conteúdo: hero em `heroImage` (`src/content/home.ts`), produtos em `image` de cada item de
   `src/content/products.ts`, planta no `MediaSlot` de `src/components/home/GroupEsg.tsx`.
2. **Vídeo:** salve os 5 arquivos em `public/videos/` e preencha `heroVideo` em `src/content/home.ts`
   (o exemplo está no comentário logo acima da variável). Com vídeo, o pôster ocupa o lugar da foto H1.
3. Rode `npm run build`, `npm run test:e2e` e confira a home nos modos demo e público.

## 5. Checklist de aprovação

- [ ] Todas as imagens são registros reais da Arvedi
- [ ] Nenhuma marca, peça ou desenho de cliente identificável
- [ ] Autorizações de uso de imagem assinadas (quando houver pessoas)
- [ ] EPIs e segurança conferidos pela área filmada
- [ ] Nenhuma marcação de norma ou certificação não validada
- [ ] Texto alternativo de cada foto aprovado
- [ ] Pesos dos vídeos dentro dos limites
- [ ] Aprovação final de Comunicação/Marketing
