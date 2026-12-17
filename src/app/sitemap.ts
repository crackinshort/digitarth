import type { MetadataRoute } from "next";
import { articles } from "@/lib/learn";
import { worksheetSlugs } from "@/content/worksheets";

const SITE = "https://digitarth.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE}/learn`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/share`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/share/myth-cards`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/stories`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/volunteer`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/mission-vision`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/governance`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/legal/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/legal/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/legal/refund`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/legal/grievance`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const lessonRoutes: MetadataRoute.Sitemap = articles
    .filter((a) => a.status === "published")
    .map((a) => ({
      url: `${SITE}/learn/${a.slug}`,
      lastModified: new Date(a.updatedISO),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const worksheetRoutes: MetadataRoute.Sitemap = worksheetSlugs().map((slug) => ({
    url: `${SITE}/share/worksheets/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...lessonRoutes, ...worksheetRoutes];
}
