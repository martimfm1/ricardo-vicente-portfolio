/**
 * CONFIGURAÇÃO GLOBAL DE IMAGENS DO PORTFÓLIO
 *
 * Este é o único ficheiro que precisas de editar para trocar fotografias.
 *
 * 1. Adiciona as fotografias finais em: public/images/portfolio/
 * 2. Altera apenas o campo "src" correspondente neste ficheiro.
 * 3. Usa caminhos públicos a começar por "/images/portfolio/".
 *
 * Exemplo:
 *   src: "/images/portfolio/hero.webp"
 *
 * O prefixo "public" nunca entra no caminho usado pelo site.
 * Podes usar .webp, .jpg ou .png.
 *
 * Nomes sugeridos:
 *   hero.webp       — imagem principal do primeiro ecrã
 *   portal.webp     — imagem revelada pelo portal
 *   about.webp      — fotografia da secção "Percurso"
 *   gallery-01.webp a gallery-06.webp — seis fotografias da galeria
 *
 * As imagens Unsplash abaixo são temporárias. Quando receberes as fotografias
 * finais, substitui os URLs por caminhos locais. Não alteres o componente.
 */

export type PortfolioImage = {
  src: string;
  alt: string;
};

export const portfolioMedia = {
  hero: {
    src: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2400&q=88",
    alt: "Paisagem cinematográfica para a imagem de entrada do portfólio",
  },
  portal: {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2400&q=90",
    alt: "Paisagem ao amanhecer revelada pela transição do portal",
  },
  about: {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1500&q=88",
    alt: "Câmara fotográfica — imagem temporária de demonstração",
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85",
      alt: "Paisagem de demonstração para o primeiro trabalho",
    },
    {
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85",
      alt: "Paisagem de demonstração para o segundo trabalho",
    },
    {
      src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85",
      alt: "Paisagem de demonstração para o terceiro trabalho",
    },
    {
      src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
      alt: "Retrato de demonstração para o quarto trabalho",
    },
    {
      src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85",
      alt: "Estudo de luz de demonstração para o quinto trabalho",
    },
    {
      src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=85",
      alt: "Detalhe de natureza de demonstração para o sexto trabalho",
    },
  ] satisfies PortfolioImage[],
} as const;
