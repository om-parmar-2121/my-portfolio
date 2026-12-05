import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Hero } from "@/features/home/Hero";
import { FeaturedWork } from "@/features/work/FeaturedWork";

export const metadata: Metadata = {
  title: "Portfolio design preview",
  description: "Om Parmar's portfolio preview, featuring FinTrack, StaffSphere and CMS.",
  robots: { index: false, follow: false },
};

export default function DesignPreview() {
  return (
    <div id="preview-top">
      <Navigation preview />
      <main id="content">
        <Hero workId="preview-work" />
        <FeaturedWork id="preview-work" />
      </main>
      <footer className="site-container editorial-preview-footer">
        <Link className="ui-link" href="/">Current portfolio</Link>
        <Link className="ui-link" href="/#contact">Get in touch</Link>
      </footer>
    </div>
  );
}
