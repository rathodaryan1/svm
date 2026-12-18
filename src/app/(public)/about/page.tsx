import React from "react";
import type { Metadata } from "next";
import { getWebsiteSettings } from "@/lib/data/public-data";
import { AboutView } from "@/components/public/about-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "about",
    "About Us",
    "Learn about the history, vision, mission, objectives, and management of Swami Vivekanand College of Commerce and Arts, Palitana.",
    "/about"
  );
}

export default async function AboutPage() {
  const settings = await getWebsiteSettings();
  return <AboutView settings={settings} />;
}
