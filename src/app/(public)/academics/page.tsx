import React from "react";
import type { Metadata } from "next";
import {
  getPublishedCourses,
  getPublishedDepartments,
} from "@/lib/data/public-data";
import { AcademicsView } from "@/components/public/academics-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "academics",
    "Academics & Programmes",
    "Explore Commerce and Arts departments, undergraduate programmes, eligibility details, and academic resources at SVCCA Palitana.",
    "/academics"
  );
}

export default async function AcademicsPage() {
  const [departments, courses] = await Promise.all([
    getPublishedDepartments(),
    getPublishedCourses(),
  ]);

  return <AcademicsView departments={departments} courses={courses} />;
}
