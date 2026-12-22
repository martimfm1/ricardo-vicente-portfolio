import type { Metadata } from "next";
import PortalPrototype from "@/components/portal-prototype";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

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
    <div className="rv-site-fonts">
      <SiteHeader />
      <PortalPrototype />
      <SiteFooter />
    </div>
  );
}
