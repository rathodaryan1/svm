import React from "react";
import { getSocialLinks, getWebsiteSettings } from "@/lib/data/public-data";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { EducationalOrganizationSchema } from "@/components/seo/structured-data";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, socialLinks] = await Promise.all([
    getWebsiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4ED] text-[#252A26]">
      <EducationalOrganizationSchema
        settings={settings}
        socialLinks={socialLinks}
      />
      <SiteHeader settings={settings} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
