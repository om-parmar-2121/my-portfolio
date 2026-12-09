import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import type { ReactNode } from "react";
import { profileData } from "@/data/profile";
import "./globals.css";
import "./theme.css";
import { GeistSans } from "geist/font/sans";
import { cn } from "@/lib/utils";
import { isPreviewDeployment, siteUrl } from "@/lib/site";
import { StudioBot } from "@/features/home/StudioBot";

export const metadata: Metadata = {
  title: { default: "Om Parmar | Full-stack MERN developer", template: "%s | Om Parmar" },
  description: profileData.tagline,
  authors: [{ name: profileData.name }],
  metadataBase: new URL(siteUrl),
  robots: isPreviewDeployment ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("portfolio-theme", "font-sans", GeistSans.variable)}>
      <body id="top" className="antialiased">
        <a className="sr-only focus:not-sr-only focus:fixed focus:z-50 ui-button ui-button-primary" href="#content">Skip to content</a>
        {children}
        <StudioBot />
        <GoogleTagManager gtmId="GTM-WXNGQ8CB" />
      </body>
    </html>
  );
}
