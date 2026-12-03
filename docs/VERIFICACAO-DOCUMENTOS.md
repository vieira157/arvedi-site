# Verificação dos documentos e links externos da home

Execução: 2026-12-03, a partir deste ambiente, com `NODE_USE_ENV_PROXY=1 npm run check:documents -- --md`
(script `scripts/check-documents.mjs`). Resultado reproduzível: rode o mesmo comando.

## Correção da contagem informada anteriormente

A entrega anterior misturou duas contagens:

- "10 de 10 documentos respondendo" referia-se às **10 URLs configuradas em `src/content/documents.ts`**:
  9 PDFs + 1 página HTML (canal de denúncias).
- "9 URLs de PDF e 2 páginas" somava também o link de **Carreiras**, que não é documento: é um link de
  navegação configurado em `src/config/contacts.ts`.

**Contagem correta:**

| Item                                           | Quantidade                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| Entradas em `documents.ts`                     | 14 (4 fichas técnicas sem URL + 10 com URL)                                      |
| Links externos de configuração (`contacts.ts`) | 2 (canal de denúncias no rodapé + carreiras)                                     |
| Itens verificados com URL                      | 12                                                                               |
| **URLs distintas verificadas**                 | **11 = 9 PDF + 2 páginas HTML** (a URL do canal de denúncias aparece em 2 itens) |
| Falhas                                         | 0                                                                                |

Os 4 links antigos de ficha técnica (HTTP 404) **não** estão no código e **nenhuma** ficha técnica está
como documento disponível: as 4 estão como "em atualização", sem URL.

## Resultado individual

| #   | Documento                                                                           | URL original                                                                                   | Tipo esperado | Content-Type    | HTTP | Bytes     | Assinatura PDF | Classificação | Onde aparece na home                                                       | Estado no projeto                                                    |
| --- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------- | --------------- | ---- | --------- | -------------- | ------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Ficha técnica – Tubos trefilados a frio                                             | — (nenhuma URL configurada)                                                                    | PDF           | não verificado  | -    | -         | -              | sem URL       | Card de produto (estado da ficha); Central de documentos › Fichas técnicas | em atualização (sem URL; visível só no modo demo; oculto no público) |
| 2   | Ficha técnica – Tubos soldados ERW                                                  | — (nenhuma URL configurada)                                                                    | PDF           | não verificado  | -    | -         | -              | sem URL       | Card de produto (estado da ficha); Central de documentos › Fichas técnicas | em atualização (sem URL; visível só no modo demo; oculto no público) |
| 3   | Ficha técnica – Tubos para caldeiras e trocadores de calor                          | — (nenhuma URL configurada)                                                                    | PDF           | não verificado  | -    | -         | -              | sem URL       | Card de produto (estado da ficha); Central de documentos › Fichas técnicas | em atualização (sem URL; visível só no modo demo; oculto no público) |
| 4   | Ficha técnica – Peças tubulares                                                     | — (nenhuma URL configurada)                                                                    | PDF           | não verificado  | -    | -         | -              | sem URL       | Card de produto (estado da ficha); Central de documentos › Fichas técnicas | em atualização (sem URL; visível só no modo demo; oculto no público) |
| 5   | Certificados ISO 9001 e IATF 16949                                                  | https://arvedi.com.br/cldst/2025/02/Certificados-Arvedi-9001-e-IATF.pdf                        | PDF           | application/pdf | 200  | 2.081.639 | válida (%PDF-) | PDF           | Qualidade e certificações; Central de documentos › Qualidade               | externo (hospedado no site atual)                                    |
| 6   | Certificado de conformidade de produto ABNT – Tubos de aço-carbono para usos comuns | https://arvedi.com.br/cldst/2026/09/Cert.-NBR.26.1.pdf                                         | PDF           | application/pdf | 200  | 2.053.510 | válida (%PDF-) | PDF           | Central de documentos › Qualidade                                          | externo (hospedado no site atual)                                    |
| 7   | Manual de requisitos para fornecedores                                              | https://arvedi.com.br/cldst/2025/08/MAN-002-Manual-de-Requisitos-para-Fornecedores-R4.pdf      | PDF           | application/pdf | 200  | 607.869   | válida (%PDF-) | PDF           | Central de documentos › Qualidade                                          | externo (hospedado no site atual)                                    |
| 8   | Relatório de Sustentabilidade                                                       | https://arvedi.com.br/cldst/2026/08/Relatorio-de-sustentabilidade-Ano-base-2025_compressed.pdf | PDF           | application/pdf | 200  | 1.046.606 | válida (%PDF-) | PDF           | Grupo Arvedi e ESG; Central de documentos › Sustentabilidade               | externo (hospedado no site atual)                                    |
| 9   | Inventário de emissões de gases de efeito estufa (GEE)                              | https://arvedi.com.br/cldst/2026/08/Relatorio-Inventario-GEE-2025.pdf                          | PDF           | application/pdf | 200  | 1.258.976 | válida (%PDF-) | PDF           | Grupo Arvedi e ESG; Central de documentos › Sustentabilidade               | externo (hospedado no site atual)                                    |
| 10  | Certificado de energia renovável                                                    | https://arvedi.com.br/cldst/2026/08/CertificadoEnergiaRenovavel_portugues_2025.pdf             | PDF           | application/pdf | 200  | 743.208   | válida (%PDF-) | PDF           | Grupo Arvedi e ESG; Central de documentos › Sustentabilidade               | externo (hospedado no site atual)                                    |
| 11  | Certificado de energia renovável (inglês)                                           | https://arvedi.com.br/cldst/2026/08/CertificadoEnergiaRenovavel_ingles_2025.pdf                | PDF           | application/pdf | 200  | 724.986   | válida (%PDF-) | PDF           | Central de documentos › Sustentabilidade                                   | externo (hospedado no site atual)                                    |
| 12  | Código de Ética                                                                     | https://arvedi.com.br/cldst/2026/01/CO-01-Codigo-de-Etica-1.pdf                                | PDF           | application/pdf | 200  | 425.713   | válida (%PDF-) | PDF           | Grupo Arvedi e ESG; Central de documentos › Governança e compliance        | externo (hospedado no site atual)                                    |
| 13  | Relatório de transparência salarial                                                 | https://arvedi.com.br/cldst/2026/04/Relatorio-de-Igualdade-Salarial.pdf                        | PDF           | application/pdf | 200  | 205.985   | válida (%PDF-) | PDF           | Grupo Arvedi e ESG; Central de documentos › Governança e compliance        | externo (hospedado no site atual)                                    |
| 14  | Canal de denúncias                                                                  | https://arvedi.com.br/denuncias-e-queixas/                                                     | Página        | text/html       | 200  | 87.055    | não se aplica  | Página HTML   | Grupo Arvedi e ESG; Central de documentos › Governança e compliance        | externo (hospedado no site atual)                                    |
| 15  | Canal de denúncias (link do rodapé)                                                 | https://arvedi.com.br/denuncias-e-queixas/                                                     | Página        | text/html       | 200  | 87.054    | não se aplica  | Página HTML   | Rodapé › Institucional                                                     | link externo (site atual)                                            |
| 16  | Carreiras (vagas no site atual)                                                     | https://arvedi.com.br/trabalhe-conosco/                                                        | Página        | text/html       | 200  | 153.463   | não se aplica  | Página HTML   | Barra superior; Menu principal; Rodapé                                     | link externo (site atual)                                            |

Links antigos de fichas técnicas (site atual):

| URL antiga                                                                           | HTTP | Content-Type | Presente no código? |
| ------------------------------------------------------------------------------------ | ---- | ------------ | ------------------- |
| https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-tubos-trefilados-rev.3.pdf      | 404  | text/html    | não                 |
| https://arvedi.com.br/cldst/2023/09/Tabelas-tecnicas-tubos-ERW-rev.3.pdf             | 404  | text/html    | não                 |
| https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-pecas-tubulares-rev.3.pdf       | 404  | text/html    | não                 |
| https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-tubos-sucroenergetico-rev.3.pdf | 404  | text/html    | não                 |

Resumo: 16 itens (14 documentos + 2 links de configuração); 12 itens com URL, 11 URLs distintas verificadas = 9 PDF + 2 página(s) HTML; 4 documentos sem URL; 0 falha(s).
