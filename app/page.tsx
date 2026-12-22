import type { Metadata } from "next";
import PortfolioExperience from "@/components/portfolio-experience";

export const metadata: Metadata = {
  title: "Ricardo Vicente — 1.º Assistente de Câmara e Foquista",
  description:
    "Portefólio de Ricardo Vicente. 1.º Assistente de Câmara e Foquista, entre Porto e Lisboa.",
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: true,
  },
};

export default function Home() {
  return <PortfolioExperience />;
}
