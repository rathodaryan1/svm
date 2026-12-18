import React from "react";
import type { Metadata } from "next";
import { getPublishedGallery } from "@/lib/data/public-data";
import { GalleryView } from "@/components/public/gallery-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "gallery",
    "Photo Gallery",
    "View photographs of the campus, library, computer laboratory, academic activities, and cultural events at SVCCA Palitana.",
    "/gallery"
  );
}

export default async function GalleryPage() {
  const items = await getPublishedGallery();
  return <GalleryView items={items} />;
}
