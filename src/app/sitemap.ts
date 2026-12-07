import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";
import { posts } from "@/data/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work", ...projectsData.map(({ slug }) => "/work/" + slug), "/blog", ...posts.map(({ slug }) => "/blog/" + slug)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
