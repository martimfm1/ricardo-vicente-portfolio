import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import PortalPrototype from "@/components/portal-prototype";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ricardo Vicente, 1st AC and Focus Puller",
  description: "Ricardo Vicente — First Assistant Camera / Focus Puller.",
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: true,
  },
};

export default function Home() {
  return (
    <div className={archivo.variable}>
      <PortalPrototype />
    </div>
  );
}
