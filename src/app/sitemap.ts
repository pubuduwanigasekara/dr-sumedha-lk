import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { PAGES } from "@/lib/llms";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${profile.site.url}${p.path === "/" ? "" : p.path}`,
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : p.path === "/about" ? 0.9 : 0.7,
  }));
}
