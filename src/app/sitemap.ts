import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/env";
import { demoResearch } from "@/lib/demo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/library", "/upload", "/dashboard", "/contact"].map((route) => ({
    url: `${appUrl}${route}`,
    lastModified: new Date()
  }));

  const research = demoResearch.map((item) => ({
    url: `${appUrl}/research/${item.slug}`,
    lastModified: new Date(item.createdAt)
  }));

  return [...routes, ...research];
}
