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
      className="text-left rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-[#142B4A]/45 transition-colors flex flex-col cursor-pointer"
    >
      <div className="relative h-48 w-full bg-[#F7F8FA]">
        <Image
          src={ev.cover_image_url || "/images/campus-hero.jpg"}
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
                ? "bg-[#142B4A] text-white text-[10px] uppercase"
                : "bg-slate-200 text-slate-700 text-[10px] uppercase"
            }
          >
            {isUpcoming ? t.common.upcoming : t.common.past}
          </Badge>
          <span className="text-[11px] uppercase tracking-wider text-[#A9853E] font-semibold">
            {ev.category}
          </span>
        </div>

        <h3 className="font-serif text-lg font-bold text-[#142B4A]">
          {pickLocalized(locale, ev.title, ev.title_gu)}
        </h3>

        {ev.summary && (
          <p className="text-sm text-slate-600 line-clamp-2">
            {pickLocalized(locale, ev.summary, ev.summary_gu)}
          </p>
        )}

        <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-500">
          <p className="flex items-center gap-1.5">
            <Calendar className="size-3.5 text-[#A9853E]" />
            {new Date(ev.event_date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
          {ev.venue && (
            <p className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[#A9853E]" />
              {pickLocalized(locale, ev.venue, ev.venue_gu)}
            </p>
          )}
        </div>
      </div>
    </button>
  );

  return (
    <div>
      <PageHeader
        title={t.events.title}
        subtitle={t.events.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <section className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.events.upcomingHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
          </div>
          {upcoming.length === 0 ? (
            <div className="rounded-lg border border-slate-200 p-8 text-sm text-slate-500">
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
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.events.pastHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
          </div>
          {past.length === 0 ? (
            <div className="rounded-lg border border-slate-200 p-8 text-sm text-slate-500">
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
                <DialogTitle className="font-serif text-xl text-[#142B4A]">
                  {pickLocalized(locale, activeEvent.title, activeEvent.title_gu)}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="relative h-56 w-full rounded-md overflow-hidden bg-[#F7F8FA]">
                  <Image
                    src={activeEvent.cover_image_url || "/images/campus-hero.jpg"}
                    alt={activeEvent.title}
                    fill
                    className="object-cover"
                    sizes="600px"
                  />
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-[#A9853E]" />
                    <strong>{t.events.date}:</strong>{" "}
                    {new Date(activeEvent.event_date).toLocaleDateString(
                      "en-IN",
                      { day: "2-digit", month: "long", year: "numeric" }
                    )}
                  </span>
                  {activeEvent.venue && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-[#A9853E]" />
                      <strong>{t.events.venue}:</strong>{" "}
                      {pickLocalized(
                        locale,
                        activeEvent.venue,
                        activeEvent.venue_gu
                      )}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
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
