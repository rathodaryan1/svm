"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminResourcesPage() {
  return (
    <CrudModule
      config={{
        table: "resources",
        title: "Student Resources",
        subtitle:
          "Upload syllabus PDFs, class timetables, study material, important forms, and result links.",
        singularLabel: "Resource",
        primaryField: "title",
        categoryField: "category",
        hasStatus: true,
        hasFeatured: true,
        categoryOptions: [
          { value: "syllabus", label: "Syllabus" },
          { value: "timetable", label: "Timetable" },
          { value: "study_material", label: "Study Material" },
          { value: "form", label: "Important Form" },
          { value: "exam_info", label: "Examination Info" },
          { value: "result", label: "Results Link" },
          { value: "other", label: "Other" },
        ],
        fields: [
          { name: "title", label: "Resource Title (English)", type: "text", required: true },
          { name: "title_gu", label: "Resource Title (Gujarati)", type: "text" },
          {
            name: "category",
            label: "Category",
            type: "select",
            halfWidth: true,
            options: [
              { value: "syllabus", label: "Syllabus" },
              { value: "timetable", label: "Timetable" },
              { value: "study_material", label: "Study Material" },
              { value: "form", label: "Important Form" },
              { value: "exam_info", label: "Examination Info" },
              { value: "result", label: "Results Link" },
              { value: "other", label: "Other" },
            ],
          },
          { name: "academic_year", label: "Academic Year", type: "text", halfWidth: true, placeholder: "2026-27" },
          { name: "semester", label: "Semester / Applicability", type: "text", halfWidth: true, placeholder: "Semester 1 & 2" },
          { name: "external_url", label: "External URL (Optional)", type: "text", halfWidth: true },
          { name: "description", label: "Description (English)", type: "textarea" },
          { name: "description_gu", label: "Description (Gujarati)", type: "textarea" },
          { name: "file_url", label: "Upload PDF Document", type: "document", folder: "resources" },
        ],
      }}
    />
  );
}
