import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/links";
import { copy } from "@/data/copy";
import { allServicePages } from "@/data/services";
import { guides } from "@/data/guides";

// Update when the page content changes, so search engines can trust lastmod.
const UPDATED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    ...allServicePages.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/pricing`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...copy.work.cases.map((c) => ({
      url: `${SITE_URL}/work/${c.slug}`,
      lastModified: UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/guides`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
