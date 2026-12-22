# SEO e imagem Open Graph

## Imagem para partilhas

O website já está configurado para utilizar a imagem:

`public/og-image.png`

Adiciona o ficheiro com esse nome e caminho — não precisas de alterar código.

**Especificações recomendadas**
- Dimensão: 1200 × 630 px (proporção 1.91:1).
- Formato: PNG.
- Peso recomendado: até 300 KB, mantendo boa qualidade.
- Composição: nome Ricardo Vicente, função e uma imagem forte do portfólio.
- Mantém texto e elementos importantes afastados das margens para evitar cortes em previews.

A imagem é utilizada em Open Graph, Facebook, LinkedIn, WhatsApp e Twitter/X. O URL público será `https://ricardo-vicente-portfolio.vercel.app/og-image.png`.

## Domínio canónico

A configuração atual utiliza `https://ricardo-vicente-portfolio.vercel.app`, o domínio público indicado no repositório. Se ligares um domínio próprio, atualiza a constante `siteUrl` em:
- `app/layout.tsx`
- `app/sitemap.ts`
- `public/robots.txt`

## O que já está configurado

- Metadados globais em português de Portugal.
- Título, descrição, palavras-chave e canonical URL.
- Open Graph e Twitter/X Cards.
- Directivas de indexação para motores de pesquisa.
- Sitemap XML em `/sitemap.xml`.
- Robots em `/robots.txt`.
- Dados estruturados Schema.org: Person, WebSite e ProfilePage.
- Identificação de serviços e áreas de trabalho sem criar páginas ou conteúdos fictícios.
