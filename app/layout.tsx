import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ricardo Vicente — Cinematography, Photography & Post-production",
  description:
    "A visual portfolio by Ricardo Vicente. Cinematography, photography and post-production. Based between Porto and Lisbon, Portugal.",
  applicationName: "Ricardo Vicente Portfolio",
  openGraph: {
    title: "Ricardo Vicente — Image, in motion.",
    description: "Cinematography · Photography · Post-production",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ricardo Vicente — Image, in motion.",
    description: "Cinematography · Photography · Post-production",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
