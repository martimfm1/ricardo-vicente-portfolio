/**
 * CONFIGURAÇÃO GLOBAL DO PORTFÓLIO
 *
 * Para substituir as fotografias:
 * 1. Adiciona os ficheiros a public/images/portfolio/.
 * 2. Altera os campos src abaixo.
 * 3. Mantém os caminhos a começar por /images/portfolio/ (sem /public).
 *
 * Também podes editar aqui os títulos, categorias, textos, email e Instagram.
 */

export type PortfolioGalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
};

export const portfolioMedia = {
  hero: {
    src: "/background.png",
    alt: "Imagem de entrada do portfólio",
  },
  portal: {
    src: "/background.png",
    alt: "Imagem de transição do portfólio",
  },
  about: {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1500&q=88",
    alt: "Retrato de trabalho de Ricardo Vicente",
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 01",
      title: "Projeto 01",
      category: "Fotografia",
    },
    {
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 02",
      title: "Projeto 02",
      category: "Imagem em movimento",
    },
    {
      src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 03",
      title: "Projeto 03",
      category: "Fotografia",
    },
    {
      src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 04",
      title: "Projeto 04",
      category: "Retrato",
    },
    {
      src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 05",
      title: "Projeto 05",
      category: "Imagem em movimento",
    },
    {
      src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=85",
      alt: "Imagem do projeto 06",
      title: "Projeto 06",
      category: "Fotografia",
    },
  ] satisfies PortfolioGalleryItem[],
  profile: {
    role: "1.º ASSISTENTE DE CÂMARA · FOQUISTA",
    bio: "Trabalho como 1.º assistente de câmara e foquista, com experiência em videoclipes, concertos, curtas-metragens em Super 16 mm e televisão. Desenvolvo também projectos de realização, edição e fotografia.",
    location: "PORTO / LISBOA",
  },
  contact: {
    email: "ricardoviiicente@gmail.com",
    instagram: "https://www.instagram.com/ricardoviiicente/",
  },
  infiniteGallery: {
    density: 3,
    imageSize: 22,
    cellSize: 112,
    viewRange: 2,
    fogNear: 90,
    fogFar: 410,
    cameraDistance: 138,
    focusDistance: 100,
    dragSpeed: 0.17,
    friction: 0.925,
    driftAmount: 2,
    desktopDpr: 1.5,
    mobileDpr: 1.15,
    mobileDensity: 2,
    mobileViewRange: 1,
  },
} as const;
