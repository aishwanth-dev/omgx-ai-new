import type { MetadataRoute } from "next";
import { PAGES, ROUTES, abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((path) => ({
    url: abs(path),
    lastModified,
    changeFrequency: PAGES[path].changeFrequency,
    priority: PAGES[path].priority,
  }));
}
