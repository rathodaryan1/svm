"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  FileText,
  Download,
  MapPin,
  Pin,
  Building2,
  Image as ImageIcon,
  Quote,
  GraduationCap,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { MotionSection } from "@/components/ui/motion-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type {
  CollegeEvent,
  Course,
  Facility,
  GalleryItem,
  Notice,
  WebsiteSettings,
} from "@/types/database";

interface HomeViewProps {
  settings: WebsiteSettings;
  courses: Course[];
  notices: Notice[];
  events: CollegeEvent[];
  facilities: Facility[];
  gallery: GalleryItem[];
  referenceNowMs: number;
}

export function HomeView({
  settings,
  courses,
  notices,
  events,
  facilities,
  gallery,
  referenceNowMs,
}: HomeViewProps) {
  const { locale, t } = useLanguage();

  const heroTitle = pickLocalized(
    locale,
    settings.hero_title,
    settings.hero_title_gu
  );
  const heroSubtitle = pickLocalized(
    locale,
    settings.hero_subtitle,
    settings.hero_subtitle_gu
  );
  const collegeName = pickLocalized(
    locale,
    settings.college_name,
    settings.college_name_gu
  );
  const aboutSummary = pickLocalized(
    locale,
    settings.about_summary,
    settings.about_summary_gu
  );
  const visionText = pickLocalized(locale, settings.vision, settings.vision_gu);
  const missionText = pickLocalized(
    locale,
    settings.mission,
    settings.mission_gu
  );
  const principalName = pickLocalized(
    locale,
    settings.principal_name,
    settings.principal_name_gu
  );
  const principalMessage = pickLocalized(
    locale,
    settings.principal_message,
    settings.principal_message_gu
  );
  const admissionBannerTitle = pickLocalized(
    locale,
    settings.admission_banner_title,
    settings.admission_banner_title_gu
  );
  const admissionBannerText = pickLocalized(
    locale,
    settings.admission_banner_text,
    settings.admission_banner_text_gu
  );

  const featuredCourses = courses.slice(0, 4);
  const latestNotices = notices.slice(0, 5);
  const highlightedEvents = events.slice(0, 3);
  const featuredFacilities = facilities.slice(0, 3);
  const previewGallery = gallery.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#142B4A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={settings.hero_image_url || "/images/campus-hero.jpg"}
            alt={collegeName}
            fill
            priority
            className="object-cover object-center opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1F36]/95 via-[#142B4A]/85 to-[#142B4A]/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#C5A15A]/50 bg-[#0E1F36]/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#D6B87A]">
              <GraduationCap className="size-3.5" />
              <span>{t.home.heroBadge}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.18]">
              {heroTitle || collegeName}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="bg-[#C5A15A] hover:bg-[#A9853E] text-[#142B4A] font-semibold h-11 px-6 rounded-md"
              >
                <Link href="/admissions#enquiry-form">
                  {t.nav.admissionEnquiry}
                  <ArrowRight className="size-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#142B4A] h-11 px-6 rounded-md"
              >
                <Link href="/academics">{t.home.exploreAcademics}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLLEGE INTRODUCTION & ABOUT SECTION */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                  {t.home.aboutEyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#142B4A] leading-snug">
                  {collegeName}
                </h2>
                <div className="h-0.5 w-14 bg-[#C5A15A]" />
                <p className="text-[#202B38]/85 text-base leading-relaxed">
                  {aboutSummary}
                </p>
                {settings.affiliation_note && (
                  <p className="text-xs text-slate-600 bg-[#F7F8FA] border border-slate-200 rounded-md px-3.5 py-2.5">
                    {pickLocalized(
                      locale,
                      settings.affiliation_note,
                      settings.affiliation_note_gu
                    )}
                  </p>
                )}
                <div className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    className="border-[#142B4A] text-[#142B4A] hover:bg-[#142B4A] hover:text-white"
                  >
                    <Link href="/about">
                      {t.common.learnMore}
                      <ArrowRight className="size-4 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6">
                  <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-2">
                    {t.about.visionHeading}
                  </h3>
                  <p className="text-sm text-[#202B38]/85 leading-relaxed">
                    {visionText}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6">
                  <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-2">
                    {t.about.missionHeading}
                  </h3>
                  <p className="text-sm text-[#202B38]/85 leading-relaxed">
                    {missionText}
                  </p>
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMMES */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                  {t.home.academicsEyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#142B4A]">
                  {t.home.academicsHeading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  {t.home.academicsSub}
                </p>
              </div>
              <Button asChild variant="outline" className="shrink-0 bg-white">
                <Link href="/academics">
                  {t.common.viewAll}
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-lg border border-slate-200 p-6 shadow-xs hover:border-[#142B4A]/40 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-[#142B4A]/8 text-[#142B4A] border border-[#142B4A]/15 uppercase tracking-wider text-[11px]"
                      >
                        {course.level}
                      </Badge>
                      {course.code && (
                        <span className="font-mono text-xs text-slate-500">
                          {course.code}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#142B4A]">
                      {pickLocalized(locale, course.title, course.title_gu)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pickLocalized(
                        locale,
                        course.description,
                        course.description_gu
                      )}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="size-3.5 text-[#A9853E]" />
                      {t.common.duration}:{" "}
                      <strong className="text-[#142B4A]">
                        {pickLocalized(
                          locale,
                          course.duration,
                          course.duration_gu
                        )}
                      </strong>
                    </span>
                    <Link
                      href="/academics"
                      className="font-semibold text-[#142B4A] hover:text-[#A9853E] inline-flex items-center gap-1"
                    >
                      {t.common.learnMore}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 4. PRINCIPAL'S MESSAGE */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/5] max-w-xs mx-auto rounded-lg overflow-hidden border border-slate-200 bg-[#F7F8FA] shadow-xs">
                  <Image
                    src={
                      settings.principal_photo_url ||
                      "/images/principal-placeholder.svg"
                    }
                    alt={principalName || "Principal"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 320px, 360px"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                  {t.home.principalEyebrow}
                </p>
                <Quote className="size-8 text-[#C5A15A]/70" />
                <blockquote className="text-base sm:text-lg text-[#202B38] leading-relaxed font-normal">
                  {principalMessage}
                </blockquote>
                <div className="pt-2 border-t border-slate-200">
                  <p className="font-serif text-lg font-bold text-[#142B4A]">
                    {principalName}
                  </p>
                  {settings.principal_designation && (
                    <p className="text-sm text-slate-600">
                      {settings.principal_designation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 5. LATEST NOTICES & 6. UPCOMING EVENTS */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Notices Board */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                      {t.home.noticesEyebrow}
                    </p>
                    <h2 className="font-serif text-2xl font-bold text-[#142B4A] mt-1">
                      {t.home.noticesHeading}
                    </h2>
                  </div>
                  <Link
                    href="/notices"
                    className="text-sm font-semibold text-[#142B4A] hover:text-[#A9853E] inline-flex items-center gap-1"
                  >
                    {t.common.viewAll}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100 shadow-xs">
                  {latestNotices.length === 0 ? (
                    <p className="p-6 text-sm text-slate-500">
                      {t.common.noRecords}
                    </p>
                  ) : (
                    latestNotices.map((notice) => (
                      <div
                        key={notice.id}
                        className="p-4 sm:p-5 hover:bg-[#F7F8FA]/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {notice.is_pinned && (
                              <Badge className="bg-[#C5A15A]/20 text-[#8B6A24] border border-[#C5A15A]/40 text-[10px] uppercase">
                                <Pin className="size-2.5 mr-1" />
                                {t.common.pinned}
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className="text-[10px] uppercase tracking-wider text-slate-600"
                            >
                              {notice.category}
                            </Badge>
                            {notice.published_at && (
                              <span className="text-xs text-slate-500">
                                {new Date(
                                  notice.published_at
                                ).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            )}
                          </div>
                          <Link
                            href={`/notices?highlight=${notice.slug}`}
                            className="block font-medium text-[#142B4A] hover:text-[#1C3B66] hover:underline text-sm sm:text-base"
                          >
                            {pickLocalized(locale, notice.title, notice.title_gu)}
                          </Link>
                        </div>

                        {notice.attachment_url ? (
                          <a
                            href={notice.attachment_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] border border-slate-200 rounded px-2.5 py-1.5 hover:bg-[#142B4A] hover:text-white transition-colors shrink-0"
                          >
                            <Download className="size-3.5" />
                            PDF
                          </a>
                        ) : (
                          <Link
                            href={`/notices?highlight=${notice.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#142B4A] shrink-0"
                          >
                            <FileText className="size-3.5" />
                            {t.common.readMore}
                          </Link>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Events Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                      {t.home.eventsEyebrow}
                    </p>
                    <h2 className="font-serif text-2xl font-bold text-[#142B4A] mt-1">
                      {t.home.eventsHeading}
                    </h2>
                  </div>
                  <Link
                    href="/events"
                    className="text-sm font-semibold text-[#142B4A] hover:text-[#A9853E] inline-flex items-center gap-1"
                  >
                    {t.common.viewAll}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {highlightedEvents.length === 0 ? (
                    <div className="bg-white rounded-lg border border-slate-200 p-6 text-sm text-slate-500">
                      {t.common.noRecords}
                    </div>
                  ) : (
                    highlightedEvents.map((event) => {
                      const eventDate = new Date(event.event_date);
                      const isUpcoming = eventDate.getTime() >= referenceNowMs;
                      return (
                        <Link
                          key={event.id}
                          href="/events"
                          className="block bg-white rounded-lg border border-slate-200 p-4 shadow-xs hover:border-[#142B4A]/40 transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-14 shrink-0 rounded-md bg-[#142B4A] text-white text-center py-2">
                              <span className="block text-[10px] uppercase tracking-wider text-[#D6B87A]">
                                {eventDate.toLocaleDateString("en-IN", {
                                  month: "short",
                                })}
                              </span>
                              <span className="block font-serif text-lg font-bold leading-tight">
                                {eventDate.toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                })}
                              </span>
                            </div>

                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant="secondary"
                                  className="text-[10px] uppercase"
                                >
                                  {isUpcoming ? t.common.upcoming : t.common.past}
                                </Badge>
                                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                                  {event.category}
                                </span>
                              </div>
                              <h3 className="font-semibold text-sm text-[#142B4A] line-clamp-2">
                                {pickLocalized(locale, event.title, event.title_gu)}
                              </h3>
                              {event.venue && (
                                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                                  <MapPin className="size-3 text-[#A9853E]" />
                                  {pickLocalized(
                                    locale,
                                    event.venue,
                                    event.venue_gu
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
                        </Link>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 7. CAMPUS FACILITIES */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                  {t.home.facilitiesEyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#142B4A] mt-1">
                  {t.home.facilitiesHeading}
                </h2>
              </div>
              <Button asChild variant="outline">
                <Link href="/facilities">
                  {t.common.viewAll}
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredFacilities.map((facility) => (
                <div
                  key={facility.id}
                  className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="relative h-48 bg-[#F7F8FA]">
                    <Image
                      src={facility.image_url || "/images/campus-hero.jpg"}
                      alt={pickLocalized(locale, facility.name, facility.name_gu)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#A9853E]">
                        <Building2 className="size-3" />
                        {facility.category}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#142B4A] mt-1">
                        {pickLocalized(locale, facility.name, facility.name_gu)}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {pickLocalized(
                          locale,
                          facility.summary,
                          facility.summary_gu
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 8. PHOTO GALLERY PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A9853E]">
                  {t.home.galleryEyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#142B4A] mt-1">
                  {t.home.galleryHeading}
                </h2>
              </div>
              <Button asChild variant="outline" className="bg-white">
                <Link href="/gallery">
                  <ImageIcon className="size-4 mr-1.5" />
                  {t.common.viewAll}
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {previewGallery.map((item) => (
                <Link
                  key={item.id}
                  href="/gallery"
                  className="group relative aspect-[16/10] rounded-lg overflow-hidden border border-slate-200 bg-white shadow-xs"
                >
                  <Image
                    src={item.image_url}
                    alt={pickLocalized(locale, item.title, item.title_gu)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F36]/85 via-transparent to-transparent flex items-end p-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#D6B87A] font-semibold">
                        {item.category}
                      </span>
                      <p className="text-sm font-medium text-white line-clamp-1">
                        {pickLocalized(locale, item.title, item.title_gu)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 9. ADMISSION ENQUIRY CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-[#142B4A] text-white p-8 sm:p-12 border-l-4 border-[#C5A15A] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D6B87A]">
                <Calendar className="size-3.5" />
                <span>
                  {settings.current_academic_year || "2026-27"} —{" "}
                  {admissionBannerTitle}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {t.home.ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {admissionBannerText}
              </p>
              <p className="text-xs text-slate-300 pt-1">
                {t.home.ctaDisclaimer}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-[#C5A15A] hover:bg-[#A9853E] text-[#142B4A] font-semibold h-11 px-6"
              >
                <Link href="/admissions#enquiry-form">
                  {t.common.applyEnquiry}
                  <ArrowRight className="size-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/35 bg-transparent text-white hover:bg-white hover:text-[#142B4A] h-11 px-6"
              >
                <Link href="/contact">{t.common.contactOffice}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
