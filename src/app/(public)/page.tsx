import React from "react";
import type { Metadata } from "next";
import {
  getCachedTimestamp,
  getPublishedCourses,
  getPublishedEvents,
  getPublishedFacilities,
  getPublishedGallery,
  getPublishedNotices,
  getWebsiteSettings,
} from "@/lib/data/public-data";
import { HomeView } from "@/components/homepage/home-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "home",
    "Home | Swami Vivekanand College of Commerce and Arts, Palitana",
    "Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India. Explore Commerce and Arts programmes, notices, admissions, and campus life.",
    "/"
  );
}

export default async function HomePage() {
  const [settings, courses, notices, events, facilities, gallery, referenceNowMs] =
    await Promise.all([
      getWebsiteSettings(),
      getPublishedCourses(),
      getPublishedNotices(),
      getPublishedEvents(),
      getPublishedFacilities(),
      getPublishedGallery(),
      getCachedTimestamp(),
    ]);

  return (
    <HomeView
      settings={settings}
      courses={courses}
      notices={notices}
      events={events}
      facilities={facilities}
      gallery={gallery}
      referenceNowMs={referenceNowMs}
    />
  );
}
