import React from "react";
import type { Metadata } from "next";
import {
  getPublishedCalendar,
  getPublishedResources,
} from "@/lib/data/public-data";
import { StudentCornerView } from "@/components/public/student-corner-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "student-corner",
    "Student Corner",
    "Access academic calendar, class timetables, syllabus PDFs, study material, important forms, and examination links at SVCCA Palitana.",
    "/student-corner"
  );
}

export default async function StudentCornerPage() {
  const [resources, calendar] = await Promise.all([
    getPublishedResources(),
    getPublishedCalendar(),
  ]);

  return <StudentCornerView resources={resources} calendar={calendar} />;
}
