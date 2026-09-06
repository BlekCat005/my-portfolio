import type { MetadataRoute } from "next";
import { siteConfig } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-09-06"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
