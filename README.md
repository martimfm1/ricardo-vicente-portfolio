# Ricardo Vicente — Portfólio

Portfólio cinematográfico desenvolvido com Next.js, TypeScript, CSS e GSAP.

## Experiência

- Entrada cinematográfica com portal sincronizado com o scroll.
- Galeria 3D interactiva com arrasto, inércia, rotação automática e índice em arco.
- Cartões com profundidade e parallax.
- Texto que se transforma com a navegação entre secções.
- Layout responsivo e suporte para movimento reduzido.

## Conteúdo

As fotografias, títulos, categorias, biografia e contactos estão centralizados em \`config/portfolio-media.ts\`.

Para substituir as imagens, adiciona os ficheiros a \`public/images/portfolio/\` e altera os campos \`src\` nesse ficheiro. Não é necessário editar os componentes ou o CSS.

Os textos actuais são uma versão curta do conteúdo profissional já existente. Confirma os dados finais e substitui os títulos "Projeto 01–06" pelos nomes reais dos trabalhos.

## Desenvolvimento

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

Validação:

\`\`\`bash
pnpm typecheck
pnpm lint
pnpm build
\`\`\`
