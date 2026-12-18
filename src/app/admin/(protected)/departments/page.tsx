"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminDepartmentsPage() {
  return (
    <CrudModule
      config={{
        table: "departments",
        title: "Departments Management",
        subtitle: "Manage academic departments and department heads.",
        singularLabel: "Department",
        primaryField: "name",
        slugSourceField: "name",
        hasStatus: true,
        fields: [
          { name: "name", label: "Department Name (English)", type: "text", required: true },
          { name: "name_gu", label: "Department Name (Gujarati)", type: "text" },
          { name: "code", label: "Department Code", type: "text", halfWidth: true },
          { name: "head_of_department", label: "Head of Department", type: "text", halfWidth: true },
          { name: "email", label: "Department Email", type: "text", halfWidth: true },
          { name: "display_order", label: "Display Order", type: "number", halfWidth: true },
          { name: "description", label: "Description (English)", type: "textarea" },
          { name: "description_gu", label: "Description (Gujarati)", type: "textarea" },
        ],
      }}
    />
  );
}
