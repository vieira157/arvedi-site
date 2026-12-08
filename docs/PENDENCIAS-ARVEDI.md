# Pendências da Arvedi – home v1

Versão: 2026-12-08 · Projeto: `arvedi-site` (home tecnicamente homologada para revisão humana final; não autorizada para publicação)

Este manifesto complementa `src/content/pending.ts`. Todo item abaixo é
**CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI** até que a evidência indicada seja entregue.

**Definições usadas nas colunas:**

- **Bloqueia homologação:** impede testar a home com conteúdo e fluxos reais em um ambiente de
  homologação (staging) acessível à equipe da Arvedi.
- **Bloqueia publicação:** impede colocar o novo site no ar para o público.
- **Estado atual:** situação em 2026-12-04 no branch `review/home-complete`.

Resumo: **14 itens bloqueiam a homologação** e **36 bloqueiam a publicação** (os 14 da homologação
mais 22 próprios da publicação). A lista consolidada está no final.

---

## 1. Marketing ou Comunicação

| #   | Pendência                      | Descrição                                                                            | Impacto                                                                           | Bloqueia homologação | Bloqueia publicação | Estado atual                                   | Evidência necessária                                                |
| --- | ------------------------------ | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | -------------------- | ------------------- | ---------------------------------------------- | ------------------------------------------------------------------- |
| M1  | Manual da marca                | Documento oficial com regras de cor, tipografia e uso do logotipo                    | Cores e fonte do site são propostas                                               | Não                  | Sim                 | Não fornecido                                  | Manual da marca (PDF) ou declaração de que não existe               |
| M2  | Cores oficiais                 | Confirmar #344776 (azul) e #F5D02C (amarelo) observados no logotipo e no site        | Identidade visual; tokens em `src/styles/tokens.css`                              | Não                  | Sim                 | Cores propostas, pendentes no manual           | Valores HEX/RGB oficiais aprovados por escrito                      |
| M3  | Amarelo no CTA                 | Autorizar o uso do amarelo do logotipo como cor do botão "Solicitar cotação"         | Destaque do CTA principal                                                         | Não                  | Sim                 | Implementado provisoriamente                   | Aprovação por escrito de Marketing                                  |
| M4  | Logotipo SVG colorido          | Arquivo vetorial oficial da versão colorida                                          | Nitidez do logo; hoje PNG 350 × 41                                                | Não                  | Sim                 | Não fornecido                                  | Arquivo SVG/AI/EPS oficial + área de proteção e tamanho mínimo      |
| M5  | Logotipo SVG negativo          | Versão para fundos escuros                                                           | Hoje o logo não aparece em fundo escuro (rodapé é claro)                          | Não                  | Não                 | Não fornecido                                  | Arquivo SVG oficial negativo                                        |
| M6  | Favicon oficial                | Ícone do navegador                                                                   | Hoje usa o PNG do logotipo, sem alteração                                         | Não                  | Sim                 | Provisório                                     | Arquivo de ícone aprovado (SVG ou PNG 512 × 512)                    |
| M7  | Fotografias da planta          | Vista externa/aérea e linhas de produção de Salto                                    | Hero e bloco Grupo Arvedi exibem placeholder (demo) ou ficam sem imagem (público) | Não                  | Sim                 | Não fornecido                                  | Arquivos originais em alta resolução + autorização de uso de imagem |
| M8  | Fotografias dos produtos       | 4 linhas, mesmo enquadramento                                                        | Cards de produto sem imagem                                                       | Não                  | Sim                 | Não fornecido                                  | Arquivos originais + identificação de cada produto                  |
| M9  | Fotografias do laboratório     | Ensaios e equipamentos                                                               | Usadas na futura página de Qualidade                                              | Não                  | Não                 | Não fornecido                                  | Arquivos + nome de cada ensaio/equipamento                          |
| M10 | LinkedIn oficial               | URL do perfil institucional                                                          | Link no rodapé oculto                                                             | Não                  | Não                 | Não informado                                  | URL confirmada por Comunicação                                      |
| M11 | Clientes e cases autorizados   | Logos, casos, depoimentos                                                            | Seção de prova social oculta                                                      | Não                  | Não                 | Lista vazia                                    | Autorização por escrito de cada cliente                             |
| M12 | Vídeo curto do hero (opcional) | Plano real de produção, 8–12 s, sem som (roteiro em `docs/ROTEIRO-FOTOS-E-VIDEO.md`) | Sem vídeo, o hero usa a foto H1 (ou nada)                                         | Não                  | Não                 | Estrutura pronta, inativa (`heroVideo = null`) | Master do vídeo + aprovação de Comunicação e da área filmada        |

## 2. Comercial

| #   | Pendência                         | Descrição                                        | Impacto                                                         | Bloqueia homologação | Bloqueia publicação | Estado atual                                     | Evidência necessária                            |
| --- | --------------------------------- | ------------------------------------------------ | --------------------------------------------------------------- | -------------------- | ------------------- | ------------------------------------------------ | ----------------------------------------------- |
| C1  | WhatsApp oficial                  | Número de WhatsApp Business de vendas            | Botões de WhatsApp ocultos (topo, cotação, barra mobile)        | Não                  | Não                 | Não informado (`whatsappSales.value = null`)     | Número com DDI + confirmação de quem atende     |
| C2  | Telefone comercial                | Telefone de vendas                               | Telefone oculto (valor do site atual marcado como não validado) | Não                  | Sim                 | Copiado do site atual, `validated: false`        | Confirmação por escrito do número e horário     |
| C3  | E-mail da área                    | E-mail comercial público                         | E-mail oculto                                                   | Não                  | Sim                 | Copiado do site atual, `validated: false`        | Confirmação por escrito                         |
| C4  | Destinatários das cotações        | Quem recebe cada cotação                         | Envio real impossível                                           | Sim                  | Sim                 | Não definido (`recipientEmail = null`)           | Lista de destinatários e regra de distribuição  |
| C5  | Processo de atendimento dos leads | Prazos internos, responsável, retorno ao cliente | Sem processo, a cotação não tem dono                            | Sim                  | Sim                 | Não definido                                     | Fluxo documentado (quem, como, em quanto tempo) |
| C6  | CRM                               | Ferramenta que receberá os leads                 | Sem integração; e-mail pode servir na v1                        | Não                  | Não                 | Não definido (`crm = null`)                      | Nome da ferramenta e acesso para integração     |
| C7  | Aplicações atendidas              | Confirmar as 5 áreas exibidas                    | Seção de aplicações                                             | Sim                  | Sim                 | Exibidas como áreas atendidas; aviso só no demo  | Lista aprovada pela engenharia de vendas        |
| C8  | Relação aplicações × produtos     | Quais produtos atendem cada aplicação            | Nenhuma recomendação automática é exibida                       | Não                  | Não                 | Oculto no público; listado como pendente no demo | Tabela aprovada pela engenharia de vendas       |

## 3. Engenharia e Qualidade

| #   | Pendência                          | Descrição                                                 | Impacto                                            | Bloqueia homologação | Bloqueia publicação | Estado atual                              | Evidência necessária                     |
| --- | ---------------------------------- | --------------------------------------------------------- | -------------------------------------------------- | -------------------- | ------------------- | ----------------------------------------- | ---------------------------------------- |
| E1  | Normas por produto                 | Correspondência definitiva produto ↔ norma                | Normas ocultas no público                          | Sim                  | Sim                 | Citadas do site atual, pendentes          | Tabela aprovada pela engenharia          |
| E2  | Dimensões                          | Faixas de diâmetro/seção, espessura e comprimento         | Não exibidas                                       | Não                  | Não                 | Não exibido                               | Tabelas técnicas oficiais (planilha)     |
| E3  | Tipos de aço                       | Graus disponíveis por norma                               | Não exibidos; campo livre na cotação               | Não                  | Não                 | Não exibido                               | Lista oficial                            |
| E4  | Estados de fornecimento            | Estados por norma (ex.: EN 10305)                         | Não exibidos; campo livre na cotação               | Não                  | Não                 | Não exibido                               | Lista oficial                            |
| E5  | Escopo da NBR 5580                 | Linha de produto e escopo certificados                    | Oculta no público (todas as seções); aviso no demo | Não                  | Sim                 | Pendente; exibida após validação          | Certificado + indicação da linha coberta |
| E6  | Escopo da NBR 5590                 | Idem                                                      | Idem                                               | Não                  | Sim                 | Idem                                      | Certificado + indicação da linha coberta |
| E7  | Fichas técnicas atualizadas        | 4 PDFs (links atuais com erro 404)                        | Downloads de fichas ocultos                        | Não                  | Sim                 | "Documento em atualização" (somente demo) | 4 PDFs revisados + planilhas editáveis   |
| E8  | Validade e versão dos certificados | ISO 9001 e IATF 16949 em arquivos separados, com validade | Hoje um PDF único sem validade informada           | Não                  | Sim                 | Arquivo combinado, externo                | PDFs separados + datas de validade       |

## 4. ESG

| #   | Pendência                                  | Descrição                                                | Impacto                                            | Bloqueia homologação | Bloqueia publicação | Estado atual                    | Evidência necessária                             |
| --- | ------------------------------------------ | -------------------------------------------------------- | -------------------------------------------------- | -------------------- | ------------------- | ------------------------------- | ------------------------------------------------ |
| S1  | Escopo do certificado de energia renovável | O que o certificado cobre (unidade, período, percentual) | Nenhum valor ou alegação é exibido; só o documento | Não                  | Não                 | Somente link para o documento   | Declaração do escopo aprovada por ESG            |
| S2  | Textos e alegações permitidas              | Quais frases de sustentabilidade podem ser publicadas    | Seção mostra apenas documentos                     | Não                  | Sim                 | Somente documentos              | Lista de alegações aprovadas + fonte de cada uma |
| S3  | Ano-base e versão dos documentos           | Confirmar ano-base 2025 e versões publicadas             | Metadados exibidos                                 | Não                  | Não                 | Exibido conforme os PDFs atuais | Confirmação por escrito                          |
| S4  | Conteúdo para destaque público             | Indicadores que podem virar destaque na home             | Nenhum indicador destacado                         | Não                  | Não                 | Nenhum destaque                 | Lista aprovada com fonte                         |

## 5. Jurídico ou DPO

| #   | Pendência                                | Descrição                                                                  | Impacto                                                          | Bloqueia homologação | Bloqueia publicação                           | Estado atual                           | Evidência necessária                             |
| --- | ---------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------- | --------------------------------------------- | -------------------------------------- | ------------------------------------------------ |
| J1  | Política de Privacidade                  | Texto público da política                                                  | Sem ela o envio real fica desabilitado                           | Sim                  | Sim                                           | Não existe (`privacyPolicyUrl = null`) | Texto aprovado + URL                             |
| J2  | Texto do consentimento                   | Texto LGPD do formulário                                                   | Componente exibe "pendente"                                      | Sim                  | Sim                                           | `consentText = null`                   | Texto aprovado                                   |
| J3  | Retenção dos dados                       | Prazo de guarda dos dados de cotação                                       | Necessário para o backend                                        | Sim                  | Sim                                           | Não definido                           | Política de retenção                             |
| J4  | Tratamento dos anexos                    | Desenhos técnicos enviados por clientes (confidencialidade, prazo, acesso) | Necessário para armazenar anexos                                 | Sim                  | Sim                                           | Anexos não saem do navegador (demo)    | Regra aprovada                                   |
| J5  | Direitos do titular                      | Como o titular solicita acesso, correção e exclusão                        | Conteúdo da política                                             | Não                  | Sim                                           | Não definido                           | Procedimento aprovado                            |
| J6  | Cookies                                  | Política e aviso de cookies                                                | Hoje não há cookies nem analytics; necessário se forem incluídos | Não                  | Sim (apenas se houver cookies não essenciais) | Sem cookies                            | Política + decisão sobre analytics               |
| J7  | Canal de contato de privacidade          | E-mail ou formulário do encarregado (DPO)                                  | Conteúdo da política                                             | Não                  | Sim                                           | Não informado                          | Canal confirmado                                 |
| J8  | Requisitos para o formulário de carreira | Regras para currículos (dados sensíveis, retenção)                         | Carreiras aponta para o site atual                               | Não                  | Não                                           | Fora da v1                             | Requisitos aprovados antes de criar o formulário |

## 6. TI

| #   | Pendência                           | Descrição                                                         | Impacto                                           | Bloqueia homologação | Bloqueia publicação | Estado atual                             | Evidência necessária                                          |
| --- | ----------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------- | -------------------- | ------------------- | ---------------------------------------- | ------------------------------------------------------------- |
| T1  | Hospedagem                          | Onde o site rodará (Node.js 22.22.2+ ou build estático + funções) | Sem ambiente não há homologação                   | Sim                  | Sim                 | Não definido                             | Provedor escolhido e acesso                                   |
| T2  | DNS                                 | Apontamento do domínio                                            | Publicação                                        | Não                  | Sim                 | Não alterar até aprovação                | Plano de virada aprovado                                      |
| T3  | CMS                                 | Se o conteúdo será editado por CMS ou por arquivos                | Hoje o conteúdo está em arquivos tipados          | Não                  | Não                 | Não definido                             | Decisão registrada                                            |
| T4  | Backend da cotação                  | Serviço que recebe e valida o formulário                          | Envio real desabilitado                           | Sim                  | Sim                 | Não existe (`backendEnabled = false`)    | Serviço implementado e testado em homologação                 |
| T5  | Armazenamento de anexos             | Onde ficam os desenhos (com regras de J4)                         | Anexos não são enviados                           | Sim                  | Sim                 | Não existe                               | Serviço e política de acesso                                  |
| T6  | Proteção contra spam                | Carregada somente no formulário                                   | Necessária antes do envio real                    | Sim                  | Sim                 | Não existe (sem reCAPTCHA global)        | Solução escolhida e testada                                   |
| T7  | SMTP ou serviço transacional        | Envio dos e-mails de cotação                                      | Envio real                                        | Sim                  | Sim                 | Não definido                             | Serviço configurado (SPF/DKIM)                                |
| T8  | Monitoramento                       | Disponibilidade e erros                                           | Operação                                          | Não                  | Sim                 | Não definido                             | Ferramenta e alertas configurados                             |
| T9  | Backup                              | Código, conteúdo e anexos                                         | Recuperação                                       | Não                  | Sim                 | Remoto no GitHub; sem política de backup | Repositório remoto + política de backup                       |
| T10 | Logs                                | Registro de acesso e erros, sem dados pessoais em excesso         | Operação e LGPD                                   | Não                  | Sim                 | Não definido                             | Política de logs                                              |
| T11 | Ambientes de homologação e produção | Separação de ambientes, variáveis e acessos                       | Homologação                                       | Sim                  | Sim                 | Somente local                            | Ambientes criados                                             |
| T12 | Migração dos PDFs                   | Documentos hoje hospedados no site atual                          | Links quebram quando o site atual for substituído | Não                  | Sim                 | Links externos verificados em 2026-12-04 | PDFs copiados para o novo site + `npm run check:documents` OK |

---

## Bloqueiam a homologação (14)

C4 Destinatários das cotações · C5 Processo de leads · C7 Aplicações atendidas · E1 Normas por produto ·
J1 Política de Privacidade · J2 Consentimento · J3 Retenção · J4 Tratamento dos anexos ·
T1 Hospedagem · T4 Backend da cotação · T5 Armazenamento de anexos · T6 Anti-spam · T7 SMTP ·
T11 Ambientes.

Observação: J1–J4, T4–T7 e C4–C5 bloqueiam a homologação do **envio real de cotações**. A revisão
visual e de conteúdo da home pode ser feita antes, em ambiente local ou de homologação, no modo demo.

## Bloqueiam a publicação (36)

Os 14 acima, mais 22: M1 Manual da marca · M2 Cores · M3 Amarelo no CTA · M4 Logotipo SVG colorido ·
M6 Favicon · M7 Fotos da planta · M8 Fotos dos produtos · C2 Telefone · C3 E-mail · E5 Escopo NBR 5580 ·
E6 Escopo NBR 5590 · E7 Fichas técnicas · E8 Validade dos certificados · S2 Alegações ESG ·
J5 Direitos do titular · J6 Cookies (se houver cookies não essenciais) · J7 Canal de privacidade ·
T2 DNS · T8 Monitoramento · T9 Backup · T10 Logs · T12 Migração dos PDFs.
