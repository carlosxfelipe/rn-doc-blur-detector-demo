# Documentos Fictícios de Teste (`test-documents`)

Conjunto de documentos sintéticos (dados 100% fictícios) criados para testar a tela **Documentos** (`DocumentsScreen`) e as demais abas do `rn-doc-blur-detector-demo` nos formatos **PNG**, **JPG** e **PDF**.

## Estrutura

- `images/png/` — Imagens PNG em alta definição, enquadradas sobre fundo escuro para exercitar a detecção de bordas e nitidez.
- `images/jpg/` — Mesmas imagens em JPEG (qualidade 92).
- `pdfs/` — Versões em PDF vetorial A4 (com `05-contrato-social.pdf` contendo **2 páginas**, alinhado a `MAX_PDF_PAGES = 2`).
- `invalid/` — Amostras negativas propositais para testar os alertas do detector:
  - `01-rg-borrado.jpg`: imagem fora de foco (`blurry`).
  - `04-comprovante-cortado.jpg`: folha cortada na borda (`framing: poor`).

## Documentos incluídos

| #   | Documento                     | Perfil de enquadramento | Arquivos                                                                                          |
| --- | ----------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | **RG**                        | `id-card`               | `01-rg.png`, `01-rg.jpg`, `01-rg.pdf`                                                             |
| 2   | **CPF**                       | `id-card`               | `02-cpf.png`, `02-cpf.jpg`, `02-cpf.pdf`                                                          |
| 3   | **CNPJ**                      | `a4`                    | `03-cnpj.png`, `03-cnpj.jpg`, `03-cnpj.pdf`                                                       |
| 4   | **Comprovante de residência** | `a4`                    | `04-comprovante-residencia.png`, `04-comprovante-residencia.jpg`, `04-comprovante-residencia.pdf` |
| 5   | **Contrato Social**           | `a4`                    | `05-contrato-social.png`, `05-contrato-social.jpg`, `05-contrato-social.pdf` (2 págs.)            |
