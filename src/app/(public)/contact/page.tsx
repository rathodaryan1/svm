import React from "react";
import type { Metadata } from "next";
import { getSocialLinks, getWebsiteSettings } from "@/lib/data/public-data";
import { ContactView } from "@/components/public/contact-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "contact",
    "Contact Us",
    "Official address, phone numbers, email, campus map, and contact form for Swami Vivekanand College of Commerce and Arts, Palitana.",
    "/contact"
  );
}

export default async function ContactPage() {
  const [settings, socialLinks] = await Promise.all([
    getWebsiteSettings(),
    getSocialLinks(),
  ]);

  return <ContactView settings={settings} socialLinks={socialLinks} />;
}
