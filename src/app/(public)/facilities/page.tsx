import React from "react";
import type { Metadata } from "next";
import { getPublishedFacilities } from "@/lib/data/public-data";
import { FacilitiesView } from "@/components/public/facilities-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "facilities",
    "Campus Facilities",
    "Explore verified library, classroom, computer laboratory, and campus infrastructure at Swami Vivekanand College of Commerce and Arts, Palitana.",
    "/facilities"
  );
}

export default async function FacilitiesPage() {
  const facilities = await getPublishedFacilities();
  return <FacilitiesView facilities={facilities} />;
}
