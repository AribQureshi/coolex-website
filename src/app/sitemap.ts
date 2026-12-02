import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ["", 1], ["/services", 0.9], ["/quote", 0.9], ["/products", 0.8], ["/projects", 0.7],
    ["/about", 0.7], ["/gallery", 0.6], ["/contact", 0.8], ["/privacy-policy", 0.2], ["/terms", 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
