"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminEventsPage() {
  return (
    <CrudModule
      config={{
        table: "events",
        title: "Events Management",
        subtitle:
          "Manage upcoming and past campus events, seminars, cultural programmes, and photographs.",
        singularLabel: "Event",
        primaryField: "title",
        slugSourceField: "title",
        categoryField: "category",
        hasStatus: true,
        hasFeatured: true,
        categoryOptions: [
          { value: "academic", label: "Academic" },
          { value: "cultural", label: "Cultural" },
          { value: "sports", label: "Sports" },
          { value: "seminar", label: "Seminar & Workshop" },
          { value: "nss", label: "NSS" },
          { value: "other", label: "Other" },
        ],
        fields: [
          { name: "title", label: "Event Title (English)", type: "text", required: true },
          { name: "title_gu", label: "Event Title (Gujarati)", type: "text" },
          {
            name: "category",
            label: "Category",
            type: "select",
            halfWidth: true,
            options: [
              { value: "academic", label: "Academic" },
              { value: "cultural", label: "Cultural" },
              { value: "sports", label: "Sports" },
              { value: "seminar", label: "Seminar & Workshop" },
              { value: "nss", label: "NSS" },
              { value: "other", label: "Other" },
            ],
          },
          { name: "event_date", label: "Event Date & Time", type: "datetime", required: true, halfWidth: true },
          { name: "venue", label: "Venue (English)", type: "text", halfWidth: true },
          { name: "venue_gu", label: "Venue (Gujarati)", type: "text", halfWidth: true },
          { name: "summary", label: "Short Summary (English)", type: "textarea" },
          { name: "summary_gu", label: "Short Summary (Gujarati)", type: "textarea" },
          { name: "description", label: "Full Description (English)", type: "textarea" },
          { name: "description_gu", label: "Full Description (Gujarati)", type: "textarea" },
          { name: "cover_image_url", label: "Cover Photograph", type: "image", folder: "events" },
        ],
      }}
    />
  );
}
