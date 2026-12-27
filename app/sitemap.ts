import type { MetadataRoute } from "next";
import { publicPages, siteUrl } from "@/lib/public-site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(publicPages).map(([path, { image }]) => ({
    url: siteUrl + path,
    images: [siteUrl + image.url],
  }));
}
