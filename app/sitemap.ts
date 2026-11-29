import type { MetadataRoute } from "next";
import { settlements } from "@/lib/settlements";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/settlements", "/quiz", "/alerts", "/pro", "/privacy", "/legal"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );
  const settlementPages = settlements.map((s) => ({
    url: `${SITE_URL}/settlements/${s.slug}`,
    lastModified: new Date(s.lastVerified),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));
  return [...staticPages, ...settlementPages];
}
