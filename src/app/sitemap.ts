import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { posts } from "@/content/posts";

const BASE_URL = "https://valkoserhii.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...caseStudies.map(({ meta }) => ({
      url: `${BASE_URL}/work/${meta.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...posts.map(({ meta }) => ({
      url: `${BASE_URL}/blog/${meta.slug}`,
      lastModified: new Date(meta.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
