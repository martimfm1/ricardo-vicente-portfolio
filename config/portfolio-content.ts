import type { PortfolioContent } from "../lib/content/types";
import { validatePortfolioContent } from "../lib/content/validate-portfolio";

/**
 * Fonte única do conteúdo editorial.
 * Projetos e créditos ficam vazios até existirem dados e autorizações confirmados.
 */
export const portfolioContent = {
  identity: {
    name: "Ricardo Vicente",
    role: "1.º Assistente de Câmara e Foquista",
    location: "Porto e Lisboa, Portugal",
  },
  profile: {
    eyebrow: "Percurso",
    title: "O olhar por detrás da imagem.",
    biography:
      "Trabalha como 1.º assistente de câmara e foquista, com trabalho em videoclipes, concertos, curtas-metragens em Super 16 mm e televisão. Desenvolve também projetos de realização, edição e fotografia analógica.",
    areas: [
      "Assistência de câmara",
      "Foquismo",
      "Videoclipes",
      "Concertos",
      "Curtas-metragens em Super 16 mm",
      "Televisão",
      "Realização",
      "Edição",
      "Fotografia analógica",
    ],
  },
  work: {
    eyebrow: "Trabalhos",
    title: "Imagem em movimento.",
    description:
      "Uma seleção de trabalhos será apresentada nesta secção quando os projetos, imagens e respetivos créditos estiverem confirmados.",
    emptyState:
      "Os trabalhos selecionados serão publicados aqui após confirmação dos materiais e autorizações.",
    projects: [],
  },
  credits: {
    title: "Créditos",
    introduction:
      "Os créditos serão apresentados em conjunto com os projetos correspondentes, após confirmação de cada participação.",
    entries: [],
  },
  contact: {
    title: "Vamos conversar.",
    introduction: "Para propostas de trabalho, colaborações ou outros assuntos profissionais.",
    email: "ricardoviiicente@gmail.com",
    instagram: "https://www.instagram.com/ricardoviiicente/",
  },
} satisfies PortfolioContent;

validatePortfolioContent(portfolioContent);
