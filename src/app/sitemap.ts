import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: `${site.url}${path}` }));
}
