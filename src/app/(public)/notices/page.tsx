import React from "react";
import type { Metadata } from "next";
import { getPublishedNotices } from "@/lib/data/public-data";
import { NoticesView } from "@/components/public/notices-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "notices",
    "Notices & Circulars",
    "Official college announcements, admission circulars, examination schedules, and PDF notices from SVCCA Palitana.",
    "/notices"
  );
}

export default async function NoticesPage() {
  const notices = await getPublishedNotices();
  return <NoticesView notices={notices} />;
}
