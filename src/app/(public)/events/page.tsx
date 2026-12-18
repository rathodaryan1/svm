import React from "react";
import type { Metadata } from "next";
import { getCachedTimestamp, getPublishedEvents } from "@/lib/data/public-data";
import { EventsView } from "@/components/public/events-view";

import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    "events",
    "Campus Events",
    "Upcoming and past academic, cultural, and co-curricular events at Swami Vivekanand College of Commerce and Arts, Palitana.",
    "/events"
  );
}

export default async function EventsPage() {
  const [events, referenceNowMs] = await Promise.all([
    getPublishedEvents(),
    getCachedTimestamp(),
  ]);
  return <EventsView events={events} referenceNowMs={referenceNowMs} />;
}
