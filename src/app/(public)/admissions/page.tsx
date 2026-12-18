import React from "react";
import type { Metadata } from "next";
import {
  getPublishedCalendar,
  getPublishedCourses,
  getWebsiteSettings,
} from "@/lib/data/public-data";
import { AdmissionsView } from "@/components/public/admissions-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "admissions",
    "Admissions",
    "Admission procedure, eligibility guidelines, required documents, and online admission enquiry form for Swami Vivekanand College of Commerce and Arts, Palitana.",
    "/admissions"
  );
}

export default async function AdmissionsPage() {
  const [settings, courses, calendarDates] = await Promise.all([
    getWebsiteSettings(),
    getPublishedCourses(),
    getPublishedCalendar(),
  ]);

  return (
    <AdmissionsView
      settings={settings}
      courses={courses}
      calendarDates={calendarDates}
    />
  );
}
