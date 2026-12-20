import type { MetadataRoute } from "next";
import { clinicConfig } from "@/config/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = clinicConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const treatmentPages: MetadataRoute.Sitemap = clinicConfig.treatments.map(
    (treatment) => ({
      url: `${baseUrl}/treatments/${treatment.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...staticPages, ...treatmentPages];
}
