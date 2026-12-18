"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminCalendarPage() {
  return (
    <CrudModule
      config={{
        table: "academic_calendar",
        title: "Academic Calendar",
        subtitle: "Publish term dates, examination schedules, admission dates, and holidays.",
        singularLabel: "Calendar Entry",
        primaryField: "title",
        categoryField: "event_type",
        hasStatus: true,
        categoryOptions: [
          { value: "academic", label: "Academic" },
          { value: "exam", label: "Examination" },
          { value: "admission", label: "Admission" },
          { value: "holiday", label: "Holiday" },
          { value: "vacation", label: "Vacation" },
          { value: "other", label: "Other" },
        ],
        fields: [
          { name: "title", label: "Title (English)", type: "text", required: true },
          { name: "title_gu", label: "Title (Gujarati)", type: "text" },
          {
            name: "event_type",
            label: "Entry Type",
            type: "select",
            halfWidth: true,
            options: [
              { value: "academic", label: "Academic" },
              { value: "exam", label: "Examination" },
              { value: "admission", label: "Admission" },
              { value: "holiday", label: "Holiday" },
              { value: "vacation", label: "Vacation" },
              { value: "other", label: "Other" },
            ],
          },
          { name: "academic_year", label: "Academic Year", type: "text", required: true, halfWidth: true, placeholder: "2026-27" },
          { name: "start_date", label: "Start Date", type: "date", required: true, halfWidth: true },
          { name: "end_date", label: "End Date (Optional)", type: "date", halfWidth: true },
          { name: "description", label: "Description (English)", type: "textarea" },
          { name: "description_gu", label: "Description (Gujarati)", type: "textarea" },
        ],
      }}
    />
  );
}
