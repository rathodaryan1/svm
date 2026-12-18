"use client";

import React from "react";
import { CrudModule } from "@/components/admin/crud-module";

export default function AdminGalleryPage() {
  return (
    <CrudModule
      config={{
        table: "gallery",
        title: "Gallery Management",
        subtitle: "Upload and organize campus, library, academic, and event photographs.",
        singularLabel: "Gallery Image",
        primaryField: "title",
        categoryField: "category",
        hasStatus: true,
        hasFeatured: true,
        categoryOptions: [
          { value: "campus", label: "Campus" },
          { value: "events", label: "Events" },
          { value: "academics", label: "Academics" },
          { value: "library", label: "Library" },
          { value: "sports", label: "Sports" },
          { value: "cultural", label: "Cultural" },
          { value: "other", label: "Other" },
        ],
        fields: [
          { name: "title", label: "Image Title (English)", type: "text", required: true },
          { name: "title_gu", label: "Image Title (Gujarati)", type: "text" },
          {
            name: "category",
            label: "Category",
            type: "select",
            halfWidth: true,
            options: [
              { value: "campus", label: "Campus" },
              { value: "events", label: "Events" },
              { value: "academics", label: "Academics" },
              { value: "library", label: "Library" },
              { value: "sports", label: "Sports" },
              { value: "cultural", label: "Cultural" },
              { value: "other", label: "Other" },
            ],
          },
          { name: "display_order", label: "Display Order", type: "number", halfWidth: true },
          { name: "caption", label: "Caption (English)", type: "textarea" },
          { name: "caption_gu", label: "Caption (Gujarati)", type: "textarea" },
          { name: "image_url", label: "Photograph", type: "image", folder: "gallery", required: true },
        ],
      }}
    />
  );
}
