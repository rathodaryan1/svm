import React from "react";
import { SITE_URL } from "@/config/site";
import type { SocialLink, WebsiteSettings } from "@/types/database";

export function EducationalOrganizationSchema({
  settings,
  socialLinks,
}: {
  settings: WebsiteSettings;
  socialLinks: SocialLink[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: settings.college_name,
    alternateName: settings.short_name || "SVCCA Palitana",
    url: SITE_URL,
    ...(settings.logo_url ? { logo: settings.logo_url } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.official_address || "Palitana",
      addressLocality: "Palitana",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    sameAs: socialLinks.map((l) => l.url).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
