import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/academics", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/departments", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/admissions", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/faculty", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/facilities", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/student-corner", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/notices", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/events", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  ];

  const now = new Date();

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
