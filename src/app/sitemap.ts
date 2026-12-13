import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: site.url + "/demo", priority: 0.6 },
    { url: site.url + "/privacy", priority: 0.3 },
  ];
}
