import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticUrls = [
    "",
    "/om-oss",
    "/projekt",
    "/kontakt",
    "/integritetspolicy",
    "/cookies",
  ];

  const serviceUrls = site.services.map((s) => `/tjanster/${s.slug}`);
  const areaUrls = site.areas.map((a) => `/omraden/${a.slug}`);

  return [...staticUrls, ...serviceUrls, ...areaUrls].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/tjanster") || path.startsWith("/omraden") ? 0.8 : 0.6,
  }));
}
