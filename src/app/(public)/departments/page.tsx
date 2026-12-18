import React from "react";
import type { Metadata } from "next";
import {
  getPublishedCourses,
  getPublishedDepartments,
  getPublishedFaculty,
} from "@/lib/data/public-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { DepartmentsView } from "@/components/public/departments-view";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "departments",
    "Academic Departments",
    "Explore Commerce and Arts academic departments, faculty members, and programmes at Swami Vivekanand College, Palitana.",
    "/departments"
  );
}

export default async function DepartmentsPage() {
  const [departments, courses, faculty] = await Promise.all([
    getPublishedDepartments(),
    getPublishedCourses(),
    getPublishedFaculty(),
  ]);

  return (
    <DepartmentsView
      departments={departments}
      courses={courses}
      faculty={faculty}
    />
  );
}
