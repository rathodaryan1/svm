import React from "react";
import type { Metadata } from "next";
import {
  getCachedTimestamp,
  getPublishedCourses,
  getPublishedDepartments,
  getPublishedEvents,
  getPublishedFacilities,
  getPublishedFaculty,
  getPublishedGallery,
  getPublishedNotices,
  getWebsiteSettings,
} from "@/lib/data/public-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { HomeView } from "@/components/homepage/home-view";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "home",
    "Home | Swami Vivekanand College of Commerce and Arts, Palitana",
    "Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India. Explore Commerce and Arts programmes, notices, admissions, and campus life.",
    "/"
  );
}

export default async function HomePage() {
  const [
    settings,
    departments,
    courses,
    faculty,
    notices,
    events,
    facilities,
    gallery,
    referenceNowMs,
  ] = await Promise.all([
    getWebsiteSettings(),
    getPublishedDepartments(),
    getPublishedCourses(),
    getPublishedFaculty(),
    getPublishedNotices(),
    getPublishedEvents(),
    getPublishedFacilities(),
    getPublishedGallery(),
    getCachedTimestamp(),
  ]);

  return (
    <HomeView
      settings={settings}
      departments={departments}
      courses={courses}
      faculty={faculty}
      notices={notices}
      events={events}
      facilities={facilities}
      gallery={gallery}
      referenceNowMs={referenceNowMs}
    />
  );
}
