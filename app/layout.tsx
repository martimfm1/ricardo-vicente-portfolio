import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ricardo Vicente — Imagem em Movimento",
  description:
    "Portfólio de Ricardo Vicente: 1.º assistente de câmara, focus puller, realização de videoclipes, edição e fotografia. Entre o Porto e Lisboa.",
  applicationName: "Ricardo Vicente — Portfólio",
  openGraph: {
    title: "Ricardo Vicente — Imagem em Movimento",
    description: "Assistência de câmara · Focus pulling · Realização · Edição · Fotografia",
    type: "website",
    locale: "pt_PT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ricardo Vicente — Imagem em Movimento",
    description: "Assistência de câmara · Focus pulling · Realização · Edição · Fotografia",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
