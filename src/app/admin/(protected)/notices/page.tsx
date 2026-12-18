"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminNoticesPage() {
  return (
    <CrudModule
      config={{
        table: "notices",
        title: "Notices & Circulars",
        subtitle:
          "Publish announcements, examination notifications, circulars, and PDF attachments.",
        singularLabel: "Notice",
        primaryField: "title",
        slugSourceField: "title",
        categoryField: "category",
        hasStatus: true,
        hasFeatured: true,
        categoryOptions: [
          { value: "general", label: "General" },
          { value: "admission", label: "Admission" },
          { value: "examination", label: "Examination" },
          { value: "circular", label: "Circular" },
          { value: "scholarship", label: "Scholarship" },
          { value: "event", label: "Event" },
        ],
        fields: [
          { name: "title", label: "Notice Title (English)", type: "text", required: true },
          { name: "title_gu", label: "Notice Title (Gujarati)", type: "text" },
          {
            name: "category",
            label: "Category",
            type: "select",
            halfWidth: true,
            options: [
              { value: "general", label: "General" },
              { value: "admission", label: "Admission" },
              { value: "examination", label: "Examination" },
              { value: "circular", label: "Circular" },
              { value: "scholarship", label: "Scholarship" },
              { value: "event", label: "Event" },
            ],
          },
          { name: "is_pinned", label: "Pin Important Notice", type: "switch", halfWidth: true },
          { name: "summary", label: "Summary (English)", type: "textarea" },
          { name: "summary_gu", label: "Summary (Gujarati)", type: "textarea" },
          { name: "content", label: "Full Details (English)", type: "textarea" },
          { name: "content_gu", label: "Full Details (Gujarati)", type: "textarea" },
          {
            name: "attachment_url",
            label: "PDF Attachment",
            type: "document",
            folder: "notices",
          },
          { name: "published_at", label: "Publication Date", type: "datetime", halfWidth: true },
          { name: "expires_at", label: "Expiry Date (Optional)", type: "datetime", halfWidth: true },
        ],
      }}
    />
  );
}
