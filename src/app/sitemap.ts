import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work", ...projectsData.map(({ slug }) => "/work/" + slug)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
