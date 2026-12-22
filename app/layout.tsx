import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = "https://ricardo-vicente-portfolio.vercel.app";
const siteName = "Ricardo Vicente";
const pageTitle = "Ricardo Vicente — 1.º Assistente de Câmara & Foquista";
const pageDescription =
  "Portfólio de Ricardo Vicente, 1.º assistente de câmara e foquista. Descobre trabalhos em cinema, videoclipes, televisão, realização, edição e fotografia. Porto e Lisboa, Portugal.";
const ogImage = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | Ricardo Vicente",
  },
  description: pageDescription,
  applicationName: "Ricardo Vicente — Portfólio",
  creator: siteName,
  publisher: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  category: "portfolio",
  alternates: {
    canonical: "/",
    languages: {
      "pt-PT": "/",
      "x-default": "/",
    },
  },
  keywords: [
    "Ricardo Vicente",
    "1.º assistente de câmara",
    "primeiro assistente de câmara",
    "foquista",
    "focus puller",
    "assistência de câmara",
    "cinematografia",
    "cinema",
    "videoclipes",
    "televisão",
    "curtas-metragens",
    "Super 16 mm",
    "realização",
    "edição de vídeo",
    "fotografia",
    "Porto",
    "Lisboa",
    "Portugal",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "pt_PT",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Ricardo Vicente — 1.º Assistente de Câmara e Foquista",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: {
      url: ogImage,
      alt: "Ricardo Vicente — 1.º Assistente de Câmara e Foquista",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      url: siteUrl,
      image: `${siteUrl}${ogImage}`,
      jobTitle: ["1.º Assistente de Câmara", "Foquista", "Focus Puller"],
      description: pageDescription,
      email: "mailto:ricardoviiicente@gmail.com",
      sameAs: ["https://www.instagram.com/ricardoviiicente/"],
      knowsAbout: [
        "Assistência de câmara",
        "Focus pulling",
        "Cinematografia",
        "Cinema",
        "Videoclipes",
        "Televisão",
        "Realização",
        "Edição",
        "Fotografia",
        "Super 16 mm",
      ],
      address: [
        {
          "@type": "PostalAddress",
          addressLocality: "Porto",
          addressCountry: "PT",
        },
        {
          "@type": "PostalAddress",
          addressLocality: "Lisboa",
          addressCountry: "PT",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Ricardo Vicente — Portfólio",
      inLanguage: "pt-PT",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: pageTitle,
      inLanguage: "pt-PT",
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={archivo.variable}>{children}</body>
    </html>
  );
}
