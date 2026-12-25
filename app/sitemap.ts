import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";
const lastModified = new Date("2026-12-25T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/services/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${site.url}/pricing/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about/`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/privacy/`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms/`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
