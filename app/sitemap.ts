import type { MetadataRoute } from "next";
import { CONTENT_LAST_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: CONTENT_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
