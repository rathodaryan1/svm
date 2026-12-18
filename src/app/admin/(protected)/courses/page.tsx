"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminCoursesPage() {
  return (
    <CrudModule
      config={{
        table: "courses",
        title: "Courses Management",
        subtitle:
          "Manage verified academic programmes, eligibility rules, duration, and syllabi.",
        singularLabel: "Course",
        primaryField: "title",
        slugSourceField: "title",
        categoryField: "level",
        hasStatus: true,
        hasFeatured: true,
        categoryOptions: [
          { value: "undergraduate", label: "Undergraduate" },
          { value: "postgraduate", label: "Postgraduate" },
          { value: "diploma", label: "Diploma" },
          { value: "certificate", label: "Certificate" },
        ],
        fields: [
          { name: "title", label: "Programme Name (English)", type: "text", required: true },
          { name: "title_gu", label: "Programme Name (Gujarati)", type: "text" },
          {
            name: "department_id",
            label: "Department",
            type: "select",
            relationTable: "departments",
            relationLabelKey: "name",
            halfWidth: true,
          },
          {
            name: "level",
            label: "Academic Level",
            type: "select",
            halfWidth: true,
            options: [
              { value: "undergraduate", label: "Undergraduate" },
              { value: "postgraduate", label: "Postgraduate" },
              { value: "diploma", label: "Diploma" },
              { value: "certificate", label: "Certificate" },
            ],
          },
          { name: "code", label: "Course Code", type: "text", halfWidth: true },
          { name: "intake_capacity", label: "Intake Capacity (Verified)", type: "number", halfWidth: true },
          { name: "duration", label: "Duration (English)", type: "text", required: true, halfWidth: true },
          { name: "duration_gu", label: "Duration (Gujarati)", type: "text", halfWidth: true },
          { name: "eligibility", label: "Eligibility (English)", type: "textarea" },
          { name: "eligibility_gu", label: "Eligibility (Gujarati)", type: "textarea" },
          { name: "description", label: "Description (English)", type: "textarea" },
          { name: "description_gu", label: "Description (Gujarati)", type: "textarea" },
          { name: "syllabus_url", label: "Syllabus PDF", type: "document", folder: "syllabi" },
          { name: "display_order", label: "Display Order", type: "number", halfWidth: true },
        ],
      }}
    />
  );
}
