# Relatório de validação – home v1

## 1. Ambiente da execução

| Item                 | Valor                                                                                |
| -------------------- | ------------------------------------------------------------------------------------ |
| Data e hora          | 2026-12-03, 16:17–16:21 UTC (instalação limpa, testes, build, capturas e Lighthouse) |
| Sistema operacional  | Ubuntu 24.04.5 LTS, Linux x64 (contêiner), 4 CPUs, 16 GB RAM                         |
| Node.js              | 22.23.5 (`.nvmrc`)                                                                   |
| npm                  | 10.9.9                                                                               |
| Pasta testada        | Cópia limpa do projeto, sem `node_modules`, `.next`, `.env.local` e caches           |
| Navegador dos testes | Chromium do Playwright 1.63.0 (Chrome 158)                                           |

**Versões principais (instaladas por `npm ci` a partir do `package-lock.json`):**

| Pacote                             | Versão | Situação                                                                       |
| ---------------------------------- | ------ | ------------------------------------------------------------------------------ |
| next                               | 16.5.0 | estável (`latest`)                                                             |
| react / react-dom                  | 19.3.1 | estável (`latest`)                                                             |
| typescript                         | 5.9.3  | estável; faixa exigida por eslint-config-next: `>=4.8.4 <6.1.0`                |
| tailwindcss / @tailwindcss/postcss | 4.3.5  | estável (`latest`)                                                             |
| eslint                             | 9.39.5 | estável (`maintenance`); eslint-config-next exige `>=9`                        |
| eslint-config-next                 | 16.5.0 | estável, mesma versão do Next                                                  |
| vitest                             | 5.1.2  | estável (`latest`); requer Vite 6–8                                            |
| vite                               | 8.4.1  | estável (`latest`)                                                             |
| @vitejs/plugin-react               | 6.3.1  | estável (`latest`); requer Vite 8                                              |
| jsdom                              | 31.0.1 | estável; requer Node `^22.22.2`                                                |
| @playwright/test / playwright-core | 1.63.0 | estável; fixado para usar o Chromium instalado (override de `playwright-core`) |
| @axe-core/playwright / axe-core    | 4.14.1 | estável (`latest`)                                                             |
| prettier                           | 3.10.1 | estável                                                                        |

Nenhuma dependência é prerelease. Todas as versões estão fixas no `package.json`.
`engines.node` corrigido para `^22.22.2 || ^24.15.0 || >=26.0.0` (exigência real de jsdom e Vitest).

## 2. Legenda de status

- **Executado e aprovado**
- **Executado e reprovado**
- **Criado, mas não executado**
- **Verificação manual pendente**

## 3. Resultados (instalação limpa)

Log sanitizado: `docs/logs/instalacao-limpa.log`.

| #   | Comando                                              | Modo | Resultado                                                                      | Status                                                      |
| --- | ---------------------------------------------------- | ---- | ------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| 1   | `npm ci`                                             | —    | 453 pacotes instalados; 0 vulnerabilidades                                     | Executado e aprovado                                        |
| 2   | `npm run lint`                                       | —    | 0 erros, 0 avisos                                                              | Executado e aprovado                                        |
| 3   | `npm run typecheck` (`next typegen && tsc --noEmit`) | —    | 0 erros                                                                        | Executado e aprovado                                        |
| 4   | `npm run test` (Vitest)                              | demo | 4 arquivos, **23 de 23** testes aprovados                                      | Executado e aprovado                                        |
| 5   | `npm run build`                                      | demo | Build de produção concluído; rotas `/`, `/_not-found`, `/robots.txt` estáticas | Executado e aprovado                                        |
| 6   | `npm run test:e2e` (Playwright, inclui axe-core)     | demo | 36 execuções: **32 aprovadas, 4 puladas, 0 reprovadas**                        | Executado e aprovado                                        |
| 7   | `npm run format:check`                               | —    | Todos os arquivos no padrão Prettier                                           | Executado e aprovado (pasta original)                       |
| 8   | `NODE_USE_ENV_PROXY=1 npm run check:documents`       | —    | 11 URLs distintas: 9 PDF + 2 páginas; 0 falhas                                 | Executado e aprovado (ver `docs/VERIFICACAO-DOCUMENTOS.md`) |
| 9   | `npm audit --omit=dev` e `npm audit`                 | —    | 0 vulnerabilidades (produção e desenvolvimento)                                | Executado e aprovado                                        |

### 3.1 Testes unitários (23)

| Arquivo                          | Testes | O que cobre                                                                                                                                                                          |
| -------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tests/unit/tokens.test.ts`      | 2      | Nenhum HEX fora de `tokens.css`; amarelo de ação nunca usado em erro                                                                                                                 |
| `tests/unit/documents.test.ts`   | 8      | Estados disponível, em atualização, indisponível, externo, sem URL, validade próxima; fichas sem URL; documentos com URL verificados                                                 |
| `tests/unit/components.test.tsx` | 8      | Capacidade sem sinal de soma e com rótulo; escopo NBR pendente; documento em atualização sem link; oculto no público; link descritivo; sem WhatsApp configurado; prova social oculta |
| `tests/unit/quote-form.test.tsx` | 5      | Mensagens e foco no primeiro erro; e-mail inválido; avanço/retorno sem perda; anexo por extensão; pré-preenchimento e conclusão sem envio                                            |

### 3.2 Testes de interface (18 cenários × 2 projetos = 36 execuções)

Projetos: **desktop** (1440 × 900) e **mobile** (Pixel 7, 412 × 915, toque).

| Cenário                                                                                        | Desktop                                                   | Mobile                                                       |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| 1. Navegação por teclado no cabeçalho (Enter, Tab, Esc, foco de volta, clique fora)            | Aprovado                                                  | **Pulado** – o menu horizontal só existe a partir de 1280 px |
| 2. Menu mobile abre e fecha (Esc, botão Fechar, foco devolvido)                                | **Pulado** – o menu em painel só existe abaixo de 1280 px | Aprovado                                                     |
| 3. CTA do hero leva à cotação                                                                  | Aprovado                                                  | Aprovado                                                     |
| 4. "Cotar este produto" pré-preenche, rola e foca                                              | Aprovado                                                  | Aprovado                                                     |
| 5. Avanço e retorno entre etapas sem perda + conclusão da demonstração                         | Aprovado                                                  | Aprovado                                                     |
| 6–7. Mensagens de obrigatórios e foco no primeiro erro                                         | Aprovado                                                  | Aprovado                                                     |
| 8. Sem WhatsApp configurado não há link                                                        | Aprovado                                                  | Aprovado                                                     |
| 9. Ficha técnica indisponível sem link nem download                                            | Aprovado                                                  | Aprovado                                                     |
| 10. Sem rolagem horizontal em 320 px                                                           | Aprovado                                                  | Aprovado                                                     |
| 11. Barra mobile não cobre conteúdo (hero, cotação, rodapé, campo em edição, espaço reservado) | **Pulado** – a barra só existe abaixo de 1024 px          | Aprovado                                                     |
| 12. Informações essenciais sem JavaScript                                                      | Aprovado                                                  | Aprovado                                                     |
| 13. Hierarquia de títulos (um H1, sem saltos)                                                  | Aprovado                                                  | Aprovado                                                     |
| 14. Nenhum `href="#"` ou link vazio                                                            | Aprovado                                                  | Aprovado                                                     |
| axe: home sem violações WCAG A/AA (2.0, 2.1, 2.2)                                              | Aprovado (0 violações)                                    | Aprovado (0 violações)                                       |
| axe: formulário com erros                                                                      | Aprovado (0 violações)                                    | Aprovado (0 violações)                                       |
| axe: menu mobile aberto                                                                        | **Pulado** – menu em painel não existe no desktop         | Aprovado (0 violações)                                       |
| Redução de movimento (`prefers-reduced-motion`)                                                | Aprovado                                                  | Aprovado                                                     |
| Viewport de 640 px (equivalente a zoom 200% em 1280 px) sem rolagem horizontal                 | Aprovado                                                  | Aprovado                                                     |

**Os 4 testes pulados** são intencionais: cada componente testado só existe em uma das larguras
(definido em `test.skip` com o motivo no próprio teste). Nenhum teste foi removido ou desativado para passar.

### 3.3 Lighthouse 13.6.0

Condições: build de produção (`next start`, localhost, sem CDN), Chrome 158 headless, throttling
**simulado**. Mobile: RTT 150 ms, 1,6 Mbps, CPU 4×. Desktop: RTT 40 ms, 10 Mbps, CPU 1×. Uma execução
por cenário (sem média). Relatórios completos em `docs/lighthouse/`.

| Cenário          | Performance | Acessibilidade | Boas práticas | SEO | LCP   | CLS | TBT    |
| ---------------- | ----------- | -------------- | ------------- | --- | ----- | --- | ------ |
| Público, mobile  | 99          | 100            | 100           | 100 | 0,9 s | 0   | 150 ms |
| Público, desktop | 100         | 100            | 100           | 100 | 0,2 s | 0   | 0 ms   |
| Demo, mobile     | 98          | 100            | 100           | 69  | 0,9 s | 0   | 170 ms |
| Demo, desktop    | 100         | 100            | 100           | 69  | 0,3 s | 0   | 0 ms   |

- O modo **público** foi medido com `ALLOW_INDEXING=true`, **somente para a medição** (o padrão é bloquear a indexação).
- O SEO 69 do modo **demo** decorre apenas do `noindex` intencional (auditoria `is-crawlable`).
- **INP: não medido.** O Lighthouse em modo navegação não mede INP; o TBT é só um indicador de
  laboratório. **Status: verificação manual pendente** (medir com usuários reais ou em modo timespan).

### 3.4 Breakpoints verificados (build limpo)

| Largura | Demo: altura / transbordo | Público: altura / transbordo | Erros de console |
| ------- | ------------------------- | ---------------------------- | ---------------- |
| 1440 px | 7.415 px / não            | 6.655 px / não               | 0                |
| 1024 px | 8.538 px / não            | 7.169 px / não               | 0                |
| 390 px  | 11.183 px / não           | 9.503 px / não               | 0                |
| 320 px  | 12.225 px / não           | 10.521 px / não              | 0                |

Na verificação anterior (2026-12-02) também foram aprovadas 375, 768 e 1280 px, sem transbordo.
No modo público, a página não exibe nenhum marcador de pendência (`[data-pending]` = 0) e nenhum
placeholder de foto. O aviso de escopo das NBR 5580/5590 permanece, por exigência.

Capturas finais (geradas a partir do build limpo): `docs/screenshots/`. As de 390 e 320 px passam de
8.000 px de altura e têm versões reduzidas em `docs/screenshots/preview/`.

## 4. Problemas corrigidos

| Data       | Problema                                                                               | Correção                                                                    |
| ---------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 2026-12-02 | Página mobile com 17.377 px                                                            | Faixa horizontal de produtos (CSS), acordeão de documentos, cards compactos |
| 2026-12-02 | Rolagem horizontal escondida no mobile (textos para leitor de tela escapando da faixa) | Faixa de produtos com `position: relative`                                  |
| 2026-12-02 | Medição de transbordo incorreta no script                                              | Comparação com a largura do viewport, não com `innerWidth`                  |
| 2026-12-02 | Favicon 404 no console                                                                 | Ícone aponta para o logotipo atual, sem alteração                           |
| 2026-12-02 | `playwright-core` em versão diferente (axe)                                            | `overrides` para 1.63.0                                                     |
| 2026-12-02 | Marcadores desalinhados no hero em 320 px                                              | Alinhamento ao topo                                                         |
| 2026-12-03 | Contagem de documentos inconsistente                                                   | Script reescrito com resultado individual e contagem por URL única          |
| 2026-12-03 | `engines.node` abaixo do exigido por jsdom/Vitest                                      | `^22.22.2 \|\| ^24.15.0 \|\| >=26.0.0` + `.nvmrc`                           |
| 2026-12-03 | `typecheck` dependia de `.next/types` (falharia numa instalação limpa)                 | `next typegen && tsc --noEmit`                                              |
| 2026-12-03 | 3 ícones sem uso                                                                       | Removidos                                                                   |

## 5. Limitações conhecidas e verificações manuais pendentes

| Item                                                                                  | Status                                                            |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| INP (Interaction to Next Paint)                                                       | Verificação manual pendente – não medido                          |
| Leitores de tela reais (NVDA, JAWS, VoiceOver, TalkBack)                              | Verificação manual pendente                                       |
| Safari/iOS real: safe area da barra inferior, `<dialog>`, rolagem horizontal da faixa | Verificação manual pendente                                       |
| Firefox e Safari desktop                                                              | Verificação manual pendente (testes automatizados só em Chromium) |
| Zoom real de 200% no navegador                                                        | Verificação manual pendente (emulado por viewport de 640 px)      |
| Impressão da página                                                                   | Criado nas especificações, não testado                            |
| Lighthouse em rede e servidor reais (hospedagem/CDN)                                  | Verificação manual pendente                                       |
| Envio real da cotação                                                                 | Fora do escopo: backend inexistente por decisão                   |
| Documentos externos                                                                   | Dependem do site atual; verificados em 2026-12-03, podem mudar    |
