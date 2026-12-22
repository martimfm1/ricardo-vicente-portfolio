# Fase 3 — Modelo de conteúdo e validação

## Fonte única de conteúdo

O conteúdo editorial está centralizado em `config/portfolio-content.ts`. A configuração separa identidade, percurso, trabalhos, créditos e contacto.

## Regras de publicação

- O texto editorial está em português de Portugal.
- A identidade e os contactos reutilizam dados já presentes no projeto e no contexto de trabalho.
- A lista de trabalhos começa vazia: não são criados títulos, produtoras, datas, equipas ou créditos fictícios.
- A lista de créditos começa vazia. Cada crédito futuro terá de identificar projeto, pessoa, função e fonte de confirmação.
- Um projeto só pode ter estado `published` quando tiver título, categoria, ano, imagem, texto alternativo e crédito de produção.
- Um registo `placeholder` só pode conter identificador e estado; não pode apresentar conteúdo que pareça um projeto real.
- A existência de uma imagem no repositório não constitui autorização para publicação.

## Validação

`lib/content/validate-portfolio.ts` valida a estrutura em runtime e devolve erros legíveis. A configuração é validada durante a importação, pelo que conteúdo inválido falha cedo no build.

Os testes em `tests/portfolio-content.test.ts` cobrem a configuração atual, requisitos de publicação, placeholders, identificadores duplicados, créditos incompletos e contactos inválidos.

## Fora do âmbito

Esta fase não preenche a galeria com fotografias, não cria créditos nem publica a biografia como texto definitivo. As secções visuais seguintes ficam para fases posteriores.
