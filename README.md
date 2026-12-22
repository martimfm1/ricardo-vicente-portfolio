# Ricardo Vicente — Portfólio

Conceito de portfólio cinematográfico para Ricardo Vicente, desenvolvido com Next.js, TypeScript, CSS e GSAP.

## Direção criativa

Uma linguagem editorial construída em torno de tipografia de grande escala, imagem, ritmo cinematográfico e uma galeria em espiral. A experiência de entrada usa a primeira letra **E** de **VICENTE** apenas como coordenada geométrica — a letra mantém exatamente o mesmo tipo, peso, espaçamento e aparência das restantes.

## Experiência incluída

- Introdução tipográfica em ecrã inteiro.
- Portal sincronizado com o scroll: aproximação ao nome, abertura vertical a partir do traço esquerdo do E e expansão horizontal até revelar a imagem em ecrã inteiro.
- A transição termina naturalmente na primeira secção do portfólio, sem clique nem modal.
- Galeria visual em espiral no desktop e grelha adaptada a mobile.
- Composição de metamorfose entre imagem fixa e movimento, ligada ao scroll.
- Biografia e áreas profissionais em português de Portugal.
- Animações de entrada, revelação, parallax, desenho da espiral e deformação orgânica.
- Navegação responsiva e suporte para `prefers-reduced-motion`.

## Tecnologia

- Next.js 16.5.3 / React 19
- TypeScript
- GSAP 3.15.1 + ScrollTrigger
- CSS personalizado

## Executar localmente

```bash
pnpm install
pnpm dev
```

Abrir http://localhost:3000.

## Conteúdo e validação antes de publicar

As imagens Unsplash são temporárias e servem apenas para testar a composição e as animações. Todas as imagens do site estão centralizadas em **`config/portfolio-media.ts`**. Quando receberes as fotografias finais, adiciona-as a `public/images/portfolio/` e altera apenas os caminhos `src` nesse ficheiro — não precisas de editar componentes ou CSS. Consulta `public/images/portfolio/README.md` para os nomes sugeridos e o formato dos caminhos.

A descrição profissional foi adaptada a partir da página pública Sobre do Ricardo: 1.º assistente de câmara, foquista (focus puller), realizador de videoclipes, editor, entusiasta de película analógica, experiência em videoclipes, concertos ao vivo, curtas-metragens em Super 16 mm e uma série televisiva de seis episódios; base entre Porto e Lisboa. Confirmar a biografia, créditos, disponibilidade e contactos diretamente com o Ricardo antes do lançamento.

A página pública consultada apresentava o email `ricardoviiicente@gmail.com` e o Instagram [@ricardoviiicente](https://www.instagram.com/ricardoviiicente/). Confirmar que os contactos continuam válidos.

## Checklist de qualidade

- [ ] Substituir todas as imagens temporárias por trabalhos autorizados.
- [ ] Confirmar biografia, créditos, localizações e contactos com o Ricardo.
- [ ] Adicionar texto alternativo descritivo para cada trabalho real.
- [ ] Executar `pnpm typecheck`, `pnpm lint` e `pnpm build`.
- [ ] Testar Safari / iOS, Android e preferências de movimento reduzido.
- [ ] Configurar domínio e imagem de partilha social.
