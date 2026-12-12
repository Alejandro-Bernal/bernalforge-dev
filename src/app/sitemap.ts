import type { MetadataRoute } from "next";
import { navLinks, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...navLinks.map((l) => ({ url: site.url + l.href }))];
}
