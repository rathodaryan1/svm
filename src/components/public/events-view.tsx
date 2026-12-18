"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CollegeEvent } from "@/types/database";

export function EventsView({
  events,
  referenceNowMs,
}: {
  events: CollegeEvent[];
  referenceNowMs: number;
}) {
  const { locale, t } = useLanguage();
  const [activeEvent, setActiveEvent] = useState<CollegeEvent | null>(null);

  const { upcoming, past } = useMemo(() => {
    const up: CollegeEvent[] = [];
    const pa: CollegeEvent[] = [];
    events.forEach((ev) => {
      if (new Date(ev.event_date).getTime() >= referenceNowMs) {
        up.push(ev);
      } else {
        pa.push(ev);
      }
    });
    up.sort(
      (a, b) =>
        new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
    );
    return { upcoming: up, past: pa };
  }, [events, referenceNowMs]);

  const renderCard = (ev: CollegeEvent, isUpcoming: boolean) => (
    <button
      key={ev.id}
      type="button"
      onClick={() => setActiveEvent(ev)}
      className="text-left rounded-xl border border-[#DFE4DD] bg-white overflow-hidden hover:border-[#12372A]/45 transition-colors flex flex-col cursor-pointer"
    >
      <div className="relative h-48 w-full bg-[#E7EDE7]">
        <Image
          src={ev.cover_image_url || "/images/campus-placeholder.svg"}
          alt={pickLocalized(locale, ev.title, ev.title_gu)}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5 space-y-2.5 flex-1">
        <div className="flex items-center justify-between gap-2">
          <Badge
            className={
              isUpcoming
                ? "bg-[#12372A] text-white text-[10px] uppercase"
                : "bg-[#E7EDE7] text-[#12372A] text-[10px] uppercase"
            }
          >
            {isUpcoming ? t.common.upcoming : t.common.past}
          </Badge>
          <span className="text-[11px] uppercase tracking-wider text-[#C69B5B] font-bold">
            {ev.category}
          </span>
        </div>

        <h3 className="font-heading text-lg font-bold text-[#12372A]">
          {pickLocalized(locale, ev.title, ev.title_gu)}
        </h3>

        {ev.summary && (
          <p className="text-sm text-[#70766F] line-clamp-2">
            {pickLocalized(locale, ev.summary, ev.summary_gu)}
          </p>
        )}

        <div className="pt-2 border-t border-[#DFE4DD] space-y-1 text-xs text-[#70766F]">
          <p className="flex items-center gap-1.5">
            <Calendar className="size-3.5 text-[#C69B5B]" />
            {new Date(ev.event_date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
          {ev.venue && (
            <p className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[#C69B5B]" />
              {pickLocalized(locale, ev.venue, ev.venue_gu)}
            </p>
          )}
        </div>
      </div>
    </button>
  );

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.eventsEyebrow}
        title={t.events.title}
        subtitle={t.events.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <section className="space-y-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#12372A]">
              {t.events.upcomingHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
          </div>
          {upcoming.length === 0 ? (
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-8 text-sm text-[#70766F]">
              {t.common.noRecords}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map((ev) => renderCard(ev, true))}
            </div>
          )}
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#12372A]">
              {t.events.pastHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
          </div>
          {past.length === 0 ? (
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-8 text-sm text-[#70766F]">
              {t.common.noRecords}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map((ev) => renderCard(ev, false))}
            </div>
          )}
        </section>
      </div>

      <Dialog
        open={Boolean(activeEvent)}
        onOpenChange={(open) => !open && setActiveEvent(null)}
      >
        <DialogContent className="sm:max-w-xl bg-white">
          {activeEvent && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-xl text-[#12372A]">
                  {pickLocalized(locale, activeEvent.title, activeEvent.title_gu)}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="relative h-56 w-full rounded-md overflow-hidden bg-[#E7EDE7]">
                  <Image
                    src={
                      activeEvent.cover_image_url ||
                      "/images/campus-placeholder.svg"
                    }
                    alt={activeEvent.title}
                    fill
                    className="object-cover"
                    sizes="600px"
                  />
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-[#70766F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-[#C69B5B]" />
                    <strong>{t.events.date}:</strong>{" "}
                    {new Date(activeEvent.event_date).toLocaleDateString(
                      "en-IN",
                      { day: "2-digit", month: "long", year: "numeric" }
                    )}
                  </span>
                  {activeEvent.venue && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-[#C69B5B]" />
                      <strong>{t.events.venue}:</strong>{" "}
                      {pickLocalized(
                        locale,
                        activeEvent.venue,
                        activeEvent.venue_gu
                      )}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#252A26] leading-relaxed whitespace-pre-line">
                  {pickLocalized(
                    locale,
                    activeEvent.description || activeEvent.summary,
                    activeEvent.description_gu || activeEvent.summary_gu
                  )}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
