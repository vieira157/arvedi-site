# Avisos de terceiros (Third-Party Notices)

Este arquivo registra os ativos de terceiros incluídos no repositório.
O código deste projeto **não** possui licença de código aberto: seu uso e sua redistribuição
dependem de autorização da Arvedi Metalfer Brasil. Por isso, não há arquivo `LICENSE` para o código.

As dependências npm (Next.js, React, Tailwind CSS etc.) não são redistribuídas neste repositório:
são instaladas a partir do `package-lock.json`, cada uma com sua própria licença, registrada em
`node_modules/<pacote>/LICENSE` após a instalação.

---

## 1. IBM Plex Sans (fonte)

| Campo                     | Informação                                                                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Família                   | IBM Plex Sans                                                                                                                                              |
| Autor / titular           | IBM Corp. (Copyright 2019 IBM Corp.)                                                                                                                       |
| Origem                    | Projeto oficial IBM Plex – https://github.com/IBM/plex                                                                                                     |
| Forma de obtenção         | Pacote npm `@fontsource/ibm-plex-sans@5.3.0` (subconjunto latino, WOFF2), copiado para o repositório em 2026-12-02. O pacote não é dependência do projeto. |
| Licença                   | SIL Open Font License, versão 1.1 (OFL-1.1)                                                                                                                |
| Texto da licença incluído | `src/assets/fonts/OFL-LICENSE.txt`                                                                                                                         |
| Licença oficial           | https://github.com/IBM/plex/blob/master/LICENSE.txt e https://openfontlicense.org                                                                          |

**Arquivos incluídos:**

| Arquivo                                                 | Peso | SHA-256                                                            |
| ------------------------------------------------------- | ---- | ------------------------------------------------------------------ |
| `src/assets/fonts/ibm-plex-sans-latin-400-normal.woff2` | 400  | `3b646991d30055a93a4ecc499713d4347953a74a947ecab435ab72070cbdab0e` |
| `src/assets/fonts/ibm-plex-sans-latin-500-normal.woff2` | 500  | `0717336fb31fcdcde4b8deb3675bb4a0f7f6d484864afcd6751ac29975962203` |
| `src/assets/fonts/ibm-plex-sans-latin-600-normal.woff2` | 600  | `8960851d691c054ed38e259bdcf1a6190d157b4203ed5bb32c632a863fb8ec2f` |
| `src/assets/fonts/ibm-plex-sans-latin-700-normal.woff2` | 700  | `42e7b0c143c19df9d99fd896e76b48f846edf0902d200bc29796b34d12c33aa7` |

**Observações de redistribuição:**

- A OFL permite usar, incorporar a sites e redistribuir a fonte, inclusive em projetos comerciais,
  desde que o texto da licença acompanhe os arquivos (atendido por `OFL-LICENSE.txt`).
- A fonte não pode ser vendida isoladamente.
- Os arquivos são subconjuntos (caracteres latinos) preparados pelo projeto Fontsource. Não foram
  alterados neste repositório. Se for necessário gerar novos subconjuntos, verificar as regras de
  “Reserved Font Name” da OFL e do projeto IBM Plex antes de distribuir versões modificadas.

---

## 2. Logotipo Arvedi Metalfer Brasil

| Campo   | Informação                                                                           |
| ------- | ------------------------------------------------------------------------------------ |
| Arquivo | `public/brand/logo-arvedi-metalfer-colorido.png` (PNG 350 × 41 px)                   |
| Origem  | Arquivo publicado no site atual (arvedi.com.br), copiado sem alteração em 2026-12-02 |
| SHA-256 | `d7db8f35011e4f62c44e16793187858afb773ed5c633dd965320467a76b221ef`                   |
| Titular | Arvedi Metalfer Brasil                                                               |

**Material de propriedade da Arvedi Metalfer, utilizado provisoriamente no projeto. Não redistribuir fora do contexto autorizado.**

O logotipo não foi redesenhado, recolorido nem vetorizado. Deve ser substituído pelos arquivos SVG
oficiais (colorido e negativo) quando fornecidos pela Arvedi.

---

## 3. Outros ativos

- **Ícones:** desenhados para este projeto (traços simples em SVG, em `src/components/ui/Icon.tsx`),
  sem cópia de biblioteca de terceiros.
- **Fotografias:** nenhuma fotografia está incluída. As áreas de imagem exibem o aviso
  “FOTOGRAFIA REAL DA ARVEDI A SER FORNECIDA” no modo demo.
- **Documentos PDF:** não estão incluídos no repositório. A home aponta para os arquivos hospedados
  no site atual da Arvedi (ver `docs/VERIFICACAO-DOCUMENTOS.md`).
