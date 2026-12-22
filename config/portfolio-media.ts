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
    src: "/background.webp",
    alt: "Imagem de entrada do portfólio",
  },
  portal: {
    src: "/portal.webp",
    alt: "Imagem de transição do portfólio",
  },
  about: {
    src: "/images/portfolio/about.webp",
    alt: "Retrato de trabalho de Ricardo Vicente",
  },
  gallery: [
    {
      src: "/images/portfolio/gallery-01.webp",
      alt: "Imagem do projeto 01",
      title: "Projeto 01",
      category: "Fotografia",
    },
    {
      src: "/images/portfolio/gallery-02.webp",
      alt: "Imagem do projeto 02",
      title: "Projeto 02",
      category: "Imagem em movimento",
    },
    {
      src: "/images/portfolio/gallery-03.webp",
      alt: "Imagem do projeto 03",
      title: "Projeto 03",
      category: "Fotografia",
    },
    {
      src: "/images/portfolio/gallery-04.webp",
      alt: "Imagem do projeto 04",
      title: "Projeto 04",
      category: "Retrato",
    },
    {
      src: "/images/portfolio/gallery-05.webp",
      alt: "Imagem do projeto 05",
      title: "Projeto 05",
      category: "Imagem em movimento",
    },
    {
      src: "/images/portfolio/gallery-06.webp",
      alt: "Imagem do projeto 06",
      title: "Projeto 06",
      category: "Fotografia",
    },
  ] satisfies PortfolioGalleryItem[],
  profile: {
    role: "A PRECISÃO POR TRÁS DE CADA IMAGEM.",
    bio: "Trabalho como 1.º assistente de câmara e foquista, com experiência em videoclipes, concertos, curtas-metragens em Super 16 mm e televisão. Desenvolvo também projectos de realização, edição e fotografia.",
    location: "PORTO / LISBOA",
  },
  contact: {
    email: "ricardoviiicente@gmail.com",
    instagram: "https://www.instagram.com/ricardoviiicente/",
  },
} as const;
