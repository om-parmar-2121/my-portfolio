import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import { AnchorScroll } from "@/components/layout/AnchorScroll";

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AnchorScroll />
      <Navigation />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
