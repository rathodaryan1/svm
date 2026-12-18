"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminFacultyPage() {
  return (
    <CrudModule
      config={{
        table: "faculty",
        title: "Faculty Management",
        subtitle:
          "Manage verified faculty profiles, designations, qualifications, and photographs.",
        singularLabel: "Faculty Member",
        primaryField: "full_name",
        slugSourceField: "full_name",
        hasStatus: true,
        hasFeatured: true,
        fields: [
          { name: "full_name", label: "Full Name (English)", type: "text", required: true },
          { name: "full_name_gu", label: "Full Name (Gujarati)", type: "text" },
          {
            name: "department_id",
            label: "Department",
            type: "select",
            relationTable: "departments",
            relationLabelKey: "name",
            halfWidth: true,
          },
          { name: "designation", label: "Designation (English)", type: "text", required: true, halfWidth: true },
          { name: "designation_gu", label: "Designation (Gujarati)", type: "text", halfWidth: true },
          { name: "qualification", label: "Qualification (Verified)", type: "text", halfWidth: true },
          { name: "specialization", label: "Specialization", type: "text", halfWidth: true },
          { name: "experience_years", label: "Experience (Years)", type: "number", halfWidth: true },
          { name: "email", label: "Official Email", type: "text", halfWidth: true },
          { name: "display_order", label: "Display Order", type: "number", halfWidth: true },
          { name: "bio", label: "Profile Bio (English)", type: "textarea" },
          { name: "bio_gu", label: "Profile Bio (Gujarati)", type: "textarea" },
          { name: "photo_url", label: "Faculty Photograph", type: "image", folder: "faculty" },
        ],
      }}
    />
  );
}
