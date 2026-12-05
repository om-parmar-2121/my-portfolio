import type { Metadata } from "next";
import { profileData } from "@/data/profile";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const documentedOrigin = "https://om-dev-portfolio.vercel.app";

function siteOrigin(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash) return url.origin;
  } catch {
    // Use the next configured source.
  }
}

export const siteUrl = (process.env.PORTFOLIO_SITE_URL && siteOrigin(process.env.PORTFOLIO_SITE_URL.trim())) ||
  (productionHost && siteOrigin("https://" + productionHost)) || documentedOrigin;

export const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl);
  const socialTitle = path === "/" ? title : title + " | " + profileData.name;
  const image = { url: new URL("/social-card.png", siteUrl), width: 1200, height: 630, alt: "Om Parmar · Full-stack MERN developer" };
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title: socialTitle, description, type: "website", siteName: profileData.name, url, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
