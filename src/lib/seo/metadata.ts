import type { Metadata } from "next";
import { getWebsiteSettings } from "@/lib/data/public-data";

export async function buildPageMetadata(
  pageKey: string,
  fallbackTitle: string,
  fallbackDescription: string,
  canonicalPath: string
): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  const override = settings.page_seo?.[pageKey];

  const title = override?.title || fallbackTitle;
  const description =
    override?.description ||
    fallbackDescription ||
    settings.seo_default_description ||
    "";

  return {
    title,
    description,
    keywords: override?.keywords || settings.seo_keywords || undefined,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "en-IN": `${canonicalPath}?lang=en`,
        "gu-IN": `${canonicalPath}?lang=gu`,
      },
    },
    openGraph: {
      title,
      description,
      images: settings.og_image_url ? [settings.og_image_url] : undefined,
    },
  };
}
