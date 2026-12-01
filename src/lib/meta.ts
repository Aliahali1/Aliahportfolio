import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(title: string, description: string, path: string, image = "/og.png?v=2"): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, locale: "ar_SA", type: "website", images: [`${site.url}${image}`] },
  };
}
