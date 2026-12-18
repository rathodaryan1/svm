import React from "react";
import type { Metadata } from "next";
import {
  getPublishedDepartments,
  getPublishedFaculty,
} from "@/lib/data/public-data";
import { FacultyView } from "@/components/public/faculty-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "faculty",
    "Faculty Directory",
    "Directory of teaching faculty members across Commerce and Arts departments at Swami Vivekanand College, Palitana.",
    "/faculty"
  );
}

export default async function FacultyPage() {
  const [faculty, departments] = await Promise.all([
    getPublishedFaculty(),
    getPublishedDepartments(),
  ]);

  return <FacultyView faculty={faculty} departments={departments} />;
}
