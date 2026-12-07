# Relatório de validação – home (homologação técnica completa)

**Situação:** HOME TECNICAMENTE HOMOLOGADA PARA REVISÃO HUMANA FINAL. NÃO ESTÁ AUTORIZADA PARA PUBLICAÇÃO.

Branch `review/home-complete`, a partir de `review/home-block-2` (`3263ecb`). Nada foi publicado:
nenhuma hospedagem, domínio, DNS, backend, envio de e-mail ou armazenamento de dados foi configurado.

## 1. Ambiente da execução

| Item                 | Valor                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------- |
| Data e hora          | 2026-12-04, 21:57 UTC (cópia limpa do branch: instalação, testes, builds e Lighthouse) |
| Commit validado      | `184262d` (código final; este relatório é o único arquivo alterado depois dele)        |
| Sistema operacional  | Ubuntu 24.04.5 LTS, Linux x64 (contêiner)                                              |
| Node.js / npm        | 22.23.5 (`.nvmrc`) / 10.9.9                                                            |
| Pasta testada        | Clone novo do branch, sem `node_modules`, `.next`, `.env.local` e caches               |
| Navegador dos testes | Chromium do Playwright 1.63.0 (Chrome 158)                                             |

Dependências: as mesmas da Fase 4 (Next 16.5.0, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.5,
Vitest 5.1.2, Playwright 1.63.0, axe-core 4.14.1), fixadas no `package.json` e instaladas por `npm ci`.
Nenhuma dependência foi adicionada, removida ou atualizada na homologação.

## 2. Legenda

- **Aprovado:** executado e aprovado nesta rodada.
- **Verificação manual pendente:** não pode ser automatizado aqui; depende de pessoa ou ambiente real.

## 3. Resultados (cópia limpa, 2026-12-04)

Log sanitizado: `docs/logs/homologacao-final.log`.

| #   | Comando                                         | Resultado                                                                   | Status   |
| --- | ----------------------------------------------- | --------------------------------------------------------------------------- | -------- |
| 1   | `npm ci`                                        | 453 pacotes; 0 vulnerabilidades                                             | Aprovado |
| 2   | `npm run format:check`                          | Todos os arquivos no padrão Prettier                                        | Aprovado |
| 3   | `npm run lint`                                  | 0 erros, 0 avisos                                                           | Aprovado |
| 4   | `npm run typecheck`                             | 0 erros                                                                     | Aprovado |
| 5   | `npm run test` (Vitest)                         | 8 arquivos, **53 de 53** testes                                             | Aprovado |
| 6   | `npm audit --omit=dev` e `npm audit`            | 0 vulnerabilidades (produção e desenvolvimento)                             | Aprovado |
| 7   | `NEXT_PUBLIC_SITE_MODE=public npm run build`    | Build de produção; rotas estáticas                                          | Aprovado |
| 8   | `NEXT_PUBLIC_SITE_MODE=public npm run test:e2e` | 118 execuções: **97 aprovadas, 21 puladas, 0 reprovadas**                   | Aprovado |
| 9   | `NEXT_PUBLIC_SITE_MODE=demo npm run build`      | Build de produção; rotas estáticas                                          | Aprovado |
| 10  | `NEXT_PUBLIC_SITE_MODE=demo npm run test:e2e`   | 118 execuções: **95 aprovadas, 23 puladas, 0 reprovadas**                   | Aprovado |
| 11  | `NODE_USE_ENV_PROXY=1 npm run check:documents`  | 11 URLs distintas (9 PDF + 2 páginas), 0 falhas; 4 links 404 fora do código | Aprovado |

**Testes pulados:** todos intencionais, com o motivo no próprio teste. 14 rodam só no projeto desktop
(definem os próprios tamanhos de tela ou testam o menu horizontal); 7 rodam só no projeto mobile (barra
fixa e menu em painel); a varredura do modo público é pulada no demo (2). Nenhum teste foi removido ou
desativado para passar.

### 3.1 Testes unitários (53)

| Arquivo                               | Testes | O que cobre                                                                                        |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `tests/unit/tokens.test.ts`           | 2      | Nenhum HEX fora de `tokens.css`; amarelo de ação nunca usado em erro                               |
| `tests/unit/documents.test.ts`        | 8      | Estados de documento (disponível, em atualização, indisponível, externo, validade próxima)         |
| `tests/unit/components.test.tsx`      | 6      | Documento em atualização sem link e oculto no público; link descritivo; sem WhatsApp; prova social |
| `tests/unit/hero.test.tsx`            | 9      | Hero por estado (com/sem foto, demo/público), quebras, barra superior                              |
| `tests/unit/credibility.test.tsx`     | 13     | Bloco 2: número e unidade unidos, origem, leitura sem CSS, compreensão do total, NBR por modo      |
| `tests/unit/quality.test.tsx`         | 5      | Bloco 5: NBR ocultas no público, aviso único no demo, página externa identificada                  |
| `tests/unit/document-center.test.tsx` | 5      | Bloco 6: contagem só de disponíveis, "Em revisão", resumo do acordeão                              |
| `tests/unit/quote-form.test.tsx`      | 5      | Foco no primeiro erro, e-mail inválido, avanço/retorno, anexos, conclusão sem envio                |

### 3.2 Testes de interface (59 cenários × 2 projetos = 118 execuções por modo)

Projetos: **desktop** (1440 × 900) e **mobile** (Pixel 7, 412 × 915, toque). Executados nos modos
público e demo, cada um contra o próprio build.

| Arquivo                  | Cenários | O que cobre                                                                                                                                   |
| ------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `home.spec.ts`           | 12       | Cabeçalho por teclado, menu mobile, CTAs, pré-preenchimento, etapas, erros, WhatsApp, ficha, 320 px, barra, títulos, `href="#"`               |
| `no-js.spec.ts`          | 1        | Conteúdo essencial e caminho para a cotação sem JavaScript                                                                                    |
| `a11y.spec.ts`           | 5        | axe WCAG 2.0/2.1/2.2 A e AA (página, formulário com erros, menu aberto), movimento reduzido, zoom 200%                                        |
| `capacity.spec.ts`       | 5        | Bloco 2: quebras em 8 tamanhos, colchete só ≥ 768 px, leitura sem CSS, certificações por modo, axe da seção                                   |
| `products.spec.ts`       | 7        | Bloco 3: os 4 produtos iniciam a cotação com o produto correto; foco no mobile; grade; estados por modo                                       |
| `applications.spec.ts`   | 8        | Bloco 4: as 5 aplicações pré-preenchem; sem recomendação de produto; sem promessas genéricas; quebras                                         |
| `quality-esg.spec.ts`    | 3        | Bloco 5: certificações por modo; documentos ESG identificados; sem alegações; quebras                                                         |
| `documents.spec.ts`      | 3        | Bloco 6: acordeão por teclado, links válidos, estados por modo, metadados sem quebra                                                          |
| `quote.spec.ts`          | 7        | Bloco 7: foco e visibilidade do primeiro erro (320, 390, 1440), etapa 2, produto mantido, anexos, conclusão sem requisições nem armazenamento |
| `mobile.spec.ts`         | 5        | Bloco 8: nenhum foco sob a barra fixa (412 e 320 px), barra sobre cotação e rodapé, rodapé sem dados inventados, 2 colunas                    |
| `public-content.spec.ts` | 3        | Bloco 9: nada pendente na tela nem no JS público; sem texto colado sem CSS; skip link                                                         |

### 3.3 Acessibilidade (axe-core 4.14, WCAG 2.2 AA)

- **0 violações** na página inteira em 1440, 1280, 1024, 768, 390, 375 e 320 px, nos modos público e demo.
- **0 violações** no formulário com erros e no menu mobile aberto (testes automatizados).
- Foco nunca encoberto pela barra fixa (WCAG 2.4.11) em 412, 390, 320 e 768 px; alvos de toque dos links do
  resumo de erros com 28 px ou mais (2.5.8).

### 3.4 Lighthouse 13.6.0

Condições: build de produção (`next start`, localhost, sem CDN), Chrome 158 headless, throttling
**simulado** (mobile: RTT 150 ms, 1,6 Mbps, CPU 4×; desktop: RTT 40 ms, 10 Mbps, CPU 1×). Uma execução por
cenário, sobre o código final. Relatórios completos em `docs/lighthouse/`.

| Cenário          | Performance | Acessibilidade | Boas práticas | SEO | LCP   | CLS | TBT    |
| ---------------- | ----------- | -------------- | ------------- | --- | ----- | --- | ------ |
| Público, mobile  | 99          | 100            | 100           | 100 | 0,9 s | 0   | 140 ms |
| Público, desktop | 100         | 100            | 100           | 100 | 0,3 s | 0   | 0 ms   |
| Demo, mobile     | 98          | 100            | 100           | 69  | 0,9 s | 0   | 170 ms |
| Demo, desktop    | 100         | 100            | 100           | 69  | 0,3 s | 0   | 0 ms   |

- Metas (Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95, LCP < 2,5 s, CLS < 0,1):
  **atingidas no modo público**, mobile e desktop.
- O público foi medido com `ALLOW_INDEXING=true` **somente para a medição** (o padrão bloqueia a indexação).
- O SEO 69 do demo decorre apenas do `noindex` intencional (auditoria `is-crawlable`).
- **INP: não medido.** O Lighthouse em modo navegação não mede INP; não há dado real de usuários.

### 3.5 Tamanhos verificados (código final)

| Largura | Público: altura / rolagem horizontal | Demo: altura / rolagem horizontal | Erros de console | axe |
| ------- | ------------------------------------ | --------------------------------- | ---------------- | --- |
| 1440 px | 6.422 px / não                       | 7.339 px / não                    | 0                | 0   |
| 1280 px | 6.422 px / não                       | 7.339 px / não                    | 0                | 0   |
| 1024 px | 6.885 px / não                       | 8.502 px / não                    | 0                | 0   |
| 768 px  | 7.760 px / não                       | 10.292 px / não                   | 0                | 0   |
| 390 px  | 8.860 px / não                       | 10.960 px / não                   | 0                | 0   |
| 375 px  | 8.956 px / não                       | 11.030 px / não                   | 0                | 0   |
| 320 px  | 9.730 px / não                       | 11.929 px / não                   | 0                | 0   |

Também verificados: 640 × 400 e 720 × 450 (zoom de 200% em 1280 e 1440 px), reflow em 320 px, página
sem CSS e página sem JavaScript. CLS 0 em 1440, 390 e 320 px, nos dois modos.

Capturas finais: `docs/screenshots/` (público 1440, 1024, 390, 320; demo 1440, 390), versões reduzidas
em `docs/screenshots/preview/` e capturas por seção em `docs/screenshots/sections/` (produtos,
aplicações e diferenciais, qualidade e ESG, documentos, cotação e rodapé mobile).

### 3.6 Varreduras

| Varredura                                                         | Resultado                                                          |
| ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| Links com `href="#"` ou vazios (código e página nos dois modos)   | 0                                                                  |
| URLs 404 conhecidas (4 fichas técnicas antigas)                   | Ausentes do código                                                 |
| Conteúdo pendente no público (tela, HTML e JavaScript enviado)    | 0 (inclui `[Demo]`, avisos, placeholders, NBR, normas por produto) |
| Dados fictícios (contatos, CNPJ, clientes, depoimentos)           | 0; só exemplos de formato em dicas de campo                        |
| Segredos em arquivos versionados                                  | 0; `.env.local` não versionado                                     |
| Requisições e armazenamento ao concluir a cotação                 | 0 requisições; nada em `localStorage`, `sessionStorage` ou cookies |
| Textos colados na leitura sem CSS                                 | 0                                                                  |
| Expressões quebradas (números e unidades, certificações, códigos) | 0 nos 8 tamanhos testados                                          |

## 4. Homologação por bloco

| Bloco | Commit    | Mensagem                                             | Problemas comprovados e corrigidos                                                                                                                                                                       |
| ----- | --------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `b98ca4d` | fix: refine home hero and header first fold          | (aprovado anteriormente)                                                                                                                                                                                 |
| 2     | `3263ecb` | fix: refine capacity and credibility section         | (aprovado anteriormente)                                                                                                                                                                                 |
| 3     | `5ace393` | fix: refine product cards and product quote flow     | Botões dos cards 2 e 4 focados parcialmente fora da faixa no mobile; 2 colunas em 1280 px com cards da mesma largura de 1440 px; títulos com palavra solta; produto pré-selecionado invisível na etapa 1 |
| 4     | `a8c3a1c` | fix: refine applications and technical differentials | "óleo-/dinâmica"; "90 mil / t/ano", "IATF / 16949", "desde / 2012" e "Grupo / Arvedi" nos diferenciais                                                                                                   |
| 5     | `f26a6c6` | fix: refine quality certifications and ESG evidence  | NBR 5580/5590 públicas na Qualidade; escopo repetido no aviso; "IATF / 16949" em 320 px; canal de denúncias como "Arquivo externo"; nome acessível "AcessarCanal"; metadados quebrados                   |
| 6     | `3ce26ac` | fix: refine document center states and availability  | "0 documentos" (público) e "4 documentos" (demo) para fichas sem arquivo; resumo lido como "Fichas técnicas0 documentos"                                                                                 |
| 7     | `faf815c` | fix: refine quote form validation and accessibility  | Campo focado empurrado para fora da tela pelo resumo de erros (320 × 568); links do resumo com 20 px; "tamanho máximo pendente" no público                                                               |
| 8     | `fd6c420` | fix: refine footer and mobile action experience      | Elementos focados sob a barra fixa (390 e 320 px); botão do card sob a barra em 320 × 568; navegação do rodapé longa no mobile                                                                           |
| 9     | `184262d` | fix: complete home visual and technical homologation | Normas e usos pendentes no JavaScript público; CTAs do hero colados sem CSS; quebras residuais; marcadores do resumo de erros desalinhados                                                               |

Cada commit foi validado antes de ser criado (formatação, lint, tipos, unitários, builds público e demo e
testes de interface relacionados). Os commits arquivados (`archive/home-homologation-all-blocks-4589c60`)
foram consultados só como referência; nada foi aplicado por cherry-pick.

## 5. Classificação do conteúdo e das funcionalidades

| Categoria                                     | Itens                                                                                                                                                                                                                                               |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Conteúdo aprovado (exibido no público)**    | Arvedi Metalfer Brasil; planta em Salto (SP), operação desde 2012; Grupo Arvedi, de origem italiana; 4 linhas de produto; 90 mil t/ano (30 mil trefilados + 60 mil soldados); ISO 9001 e IATF 16949; 5 áreas atendidas (C7); documentos verificados |
| **Conteúdo pendente (só no demo, com aviso)** | Normas por produto; usos por aplicação; NBR 5580/5590; fichas técnicas; fotografias; contatos comerciais; Política de Privacidade, CNPJ e LinkedIn; tamanho máximo dos anexos; escopo da energia renovável (ver `PENDENCIAS-ARVEDI.md`)             |
| **Funcionalidade demonstrativa**              | Cotação em 2 etapas com validação, revisão e conclusão: não envia, não grava e não anexa nada; termina com "Demonstração concluída. Nenhuma cotação foi enviada."                                                                                   |
| **Deliberadamente desabilitada**              | Envio real da cotação; downloads de fichas técnicas; páginas internas ("Ver especificações"); WhatsApp; busca; seletor PT/EN; prova social; indexação; cookies e analytics                                                                          |
| **Bloqueio de homologação humana**            | Nenhum para a revisão visual e de conteúdo da home em modo demo ou público. O envio real depende de C4, C5, J1–J4, T4–T7 e T11                                                                                                                      |
| **Bloqueio de publicação**                    | Os 36 itens listados em `PENDENCIAS-ARVEDI.md`, entre eles manual da marca, fotografias, contatos, escopos NBR, fichas técnicas, Política de Privacidade, hospedagem, DNS e migração dos PDFs                                                       |

## 6. Limitações conhecidas e verificações manuais pendentes

| Item                                                                                  | Status                                                                                                                                          |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| INP (Interaction to Next Paint)                                                       | Verificação manual pendente – não medido                                                                                                        |
| Leitores de tela reais (NVDA, JAWS, VoiceOver, TalkBack)                              | Verificação manual pendente                                                                                                                     |
| Safari/iOS real: safe area da barra inferior, `<dialog>`, rolagem horizontal da faixa | Verificação manual pendente                                                                                                                     |
| Firefox e Safari desktop                                                              | Verificação manual pendente (testes automatizados só em Chromium)                                                                               |
| Zoom real de 200% no navegador                                                        | Verificação manual pendente (emulado por viewports de 640 e 720 px)                                                                             |
| Lighthouse em rede e servidor reais (hospedagem/CDN)                                  | Verificação manual pendente                                                                                                                     |
| Documentos externos                                                                   | Dependem do site atual; verificados em 2026-12-04, podem mudar                                                                                  |
| Certificado ABNT de produto na Central de documentos                                  | Exibido no público por ser o documento oficial verificado; a norma e a linha cobertas (E5/E6) continuam pendentes e não são afirmadas na página |
| Ano no rodapé                                                                         | Calculado no build (página estática): atualiza a cada novo build                                                                                |

## 7. Declaração

Todos os critérios de homologação técnica foram atendidos: blocos 1 a 9 concluídos; lint e tipos sem
erros; todos os testes obrigatórios aprovados; nenhuma violação axe A/AA; nenhuma rolagem horizontal;
CLS 0; nenhum erro de console; nenhum link 404 conhecido nem `href="#"`; nenhum conteúdo pendente
apresentado como confirmado no público; nenhum formulário envia dados; nenhuma informação inventada; os
4 produtos iniciam a cotação corretamente; a página funciona em 320 px; o conteúdo essencial funciona
sem JavaScript; documentação atualizada; árvore Git limpa.

**HOME TECNICAMENTE HOMOLOGADA PARA REVISÃO HUMANA FINAL. NÃO ESTÁ AUTORIZADA PARA PUBLICAÇÃO.**
