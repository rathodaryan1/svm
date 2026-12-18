"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Pin,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { MotionSection } from "@/components/ui/motion-section";
import { BlurText } from "@/components/effects/blur-text";
import { Spotlight } from "@/components/effects/spotlight";
import {
  CardHoverItem,
  useCardHoverState,
} from "@/components/effects/card-hover-grid";
import { NumberTicker } from "@/components/effects/number-ticker";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type {
  CollegeEvent,
  Course,
  Department,
  Facility,
  Faculty,
  GalleryItem,
  Notice,
  WebsiteSettings,
} from "@/types/database";

interface HomeViewProps {
  settings: WebsiteSettings;
  departments: Department[];
  courses: Course[];
  faculty: Faculty[];
  notices: Notice[];
  events: CollegeEvent[];
  facilities: Facility[];
  gallery: GalleryItem[];
  referenceNowMs: number;
}

export function HomeView({
  settings,
  departments,
  courses,
  faculty,
  notices,
  events,
  facilities,
  gallery,
  referenceNowMs,
}: HomeViewProps) {
  const { locale, t } = useLanguage();
  const { hoveredId: hoveredCourse, setHoveredId: setHoveredCourse } =
    useCardHoverState();
  const { hoveredId: hoveredPillar, setHoveredId: setHoveredPillar } =
    useCardHoverState();
  const [noticeCategory, setNoticeCategory] = useState<string>("all");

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
  const historyText = pickLocalized(
    locale,
    settings.history,
    settings.history_gu
  );
  const visionText = pickLocalized(locale, settings.vision, settings.vision_gu);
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
  const featuredFacilities = facilities.slice(0, 4);
  const featuredFaculty = faculty.slice(0, 3);
  const highlightedEvents = events.slice(0, 3);
  const previewGallery = gallery.slice(0, 6);

  const filteredNotices = useMemo(() => {
    const list =
      noticeCategory === "all"
        ? notices
        : notices.filter((n) => n.category === noticeCategory);
    return list.slice(0, 5);
  }, [notices, noticeCategory]);

  const pillarIcons = [BookOpen, Users, Building2, Sparkles, ShieldCheck];

  return (
    <div className="bg-[#F6F4ED] text-[#252A26]">
      {/* B. HERO SECTION */}
      <section className="relative bg-[#12372A] text-[#F6F4ED] overflow-hidden border-b border-[#C69B5B]/30">
        <Spotlight className="-top-40 left-0 md:left-48 md:-top-20" />

        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E7EDE7 1px, transparent 1px), linear-gradient(to bottom, #E7EDE7 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C69B5B]/45 bg-[#0D2920]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C69B5B]">
                <GraduationCap className="size-3.5" />
                <span>{t.home.heroBadge}</span>
              </div>

              <BlurText
                text={heroTitle || collegeName}
                as="h1"
                highlightLastWords={2}
                highlightClassName="text-[#C69B5B] font-editorial italic font-normal"
                className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#F6F4ED] leading-[1.15]"
              />

              <p className="text-base sm:text-lg text-[#E7EDE7]/85 leading-relaxed max-w-2xl">
                {heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/admissions#enquiry-form">
                  <ShimmerButton
                    background="#0D2920"
                    shimmerColor="#C69B5B"
                    className="h-11 px-6 text-sm font-semibold"
                  >
                    <span>{t.nav.admissionEnquiry}</span>
                    <ArrowRight className="size-4 text-[#C69B5B]" />
                  </ShimmerButton>
                </Link>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#E7EDE7]/35 bg-transparent text-[#F6F4ED] hover:bg-[#F6F4ED] hover:text-[#12372A] h-11 px-6 rounded-lg font-medium"
                >
                  <Link href="/academics">{t.home.exploreAcademics}</Link>
                </Button>
              </div>
            </div>

            {/* Campus Photography Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-[#C69B5B]/40 bg-[#0D2920] shadow-xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={
                      settings.hero_image_url ||
                      "/images/campus-placeholder.svg"
                    }
                    alt={collegeName}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="px-4 py-3 bg-[#0D2920] border-t border-[#C69B5B]/25 flex items-center justify-between gap-2 text-xs text-[#E7EDE7]/85">
                  <span className="truncate font-medium">{collegeName}</span>
                  <span className="text-[#C69B5B] font-mono shrink-0">
                    {settings.current_academic_year || "2026-27"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Institutional Information Strip Below Hero */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-[#C69B5B]/25 rounded-lg overflow-hidden border border-[#C69B5B]/25">
            <div className="bg-[#0D2920]/95 p-4">
              <p className="text-[10px] uppercase tracking-widest text-[#C69B5B] font-semibold">
                Location
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#F6F4ED] mt-1">
                {pickLocalized(locale, settings.location, settings.location_gu)}
              </p>
            </div>
            <div className="bg-[#0D2920]/95 p-4">
              <p className="text-[10px] uppercase tracking-widest text-[#C69B5B] font-semibold">
                Disciplines
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#F6F4ED] mt-1">
                Commerce &amp; Arts
              </p>
            </div>
            <div className="bg-[#0D2920]/95 p-4">
              <p className="text-[10px] uppercase tracking-widest text-[#C69B5B] font-semibold">
                Academic Session
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#F6F4ED] mt-1 font-mono">
                {settings.current_academic_year || "2026-27"}
              </p>
            </div>
            <div className="bg-[#0D2920]/95 p-4">
              <p className="text-[10px] uppercase tracking-widest text-[#C69B5B] font-semibold">
                Admissions Status
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#F6F4ED] mt-1">
                {settings.admissions_open ? "Enquiries Open" : "Check Notices"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. COLLEGE INTRODUCTION (Asymmetric Image & Editorial Copy) */}
      <section className="py-16 sm:py-24 bg-[#F6F4ED] border-b border-[#DFE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#DFE4DD] bg-white shadow-xs">
                  <Image
                    src={
                      settings.hero_image_url ||
                      "/images/campus-placeholder.svg"
                    }
                    alt={`${collegeName} Campus`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <div className="rounded-lg bg-[#E7EDE7] border border-[#12372A]/15 p-4 flex items-center gap-3.5">
                  <div className="relative h-14 w-14 rounded-md overflow-hidden border border-[#12372A]/20 bg-white shrink-0">
                    <Image
                      src={
                        settings.principal_photo_url ||
                        "/images/principal-placeholder.svg"
                      }
                      alt={principalName || "Principal"}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#12372A]">
                      {t.home.principalEyebrow}
                    </p>
                    <p className="text-sm font-bold text-[#252A26] truncate">
                      {principalName}
                    </p>
                    <p className="text-xs text-[#70766F] truncate">
                      {settings.principal_designation}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                  {t.home.aboutEyebrow}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#12372A] leading-snug">
                  {collegeName}
                </h2>
                <div className="h-0.5 w-16 bg-[#C69B5B]" />

                <p className="text-base text-[#252A26]/90 leading-relaxed">
                  {aboutSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-lg bg-white border border-[#DFE4DD] p-4 space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#12372A] flex items-center gap-1.5">
                      <Compass className="size-3.5 text-[#C69B5B]" />
                      {t.about.visionHeading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed">
                      {visionText}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white border border-[#DFE4DD] p-4 space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#12372A] flex items-center gap-1.5">
                      <Award className="size-3.5 text-[#C69B5B]" />
                      {t.about.historyHeading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed line-clamp-3">
                      {historyText}
                    </p>
                  </div>
                </div>

                {principalMessage && (
                  <blockquote className="rounded-lg border-l-2 border-[#C69B5B] bg-white px-5 py-4 text-sm text-[#252A26]/85 italic font-editorial leading-relaxed">
                    <Quote className="size-4 text-[#C69B5B] mb-1.5 not-italic" />
                    {principalMessage}
                  </blockquote>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <Button
                    asChild
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    <Link href="/about">
                      {t.common.readMore}
                      <ArrowRight className="size-4 ml-1.5 text-[#C69B5B]" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-[#12372A]/25 bg-white text-[#12372A] hover:bg-[#E7EDE7]"
                  >
                    <Link href="/departments">{t.nav.departments}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* D. ACADEMIC PROGRAMMES */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DFE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                  {t.home.academicsEyebrow}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#12372A]">
                  {t.home.academicsHeading}
                </h2>
                <p className="text-sm sm:text-base text-[#70766F]">
                  {t.home.academicsSub}
                </p>
              </div>
              <div className="flex gap-2.5 shrink-0">
                <Button asChild variant="outline" className="bg-[#F6F4ED]">
                  <Link href="/departments">{t.nav.departments}</Link>
                </Button>
                <Button
                  asChild
                  className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                >
                  <Link href="/academics">
                    {t.common.viewAll}
                    <ArrowRight className="size-4 ml-1.5 text-[#C69B5B]" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredCourses.map((course) => (
                <CardHoverItem
                  key={course.id}
                  id={course.id}
                  hoveredId={hoveredCourse}
                  onHover={setHoveredCourse}
                  layoutGroup="home-courses-hover"
                  className="p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge className="bg-[#E7EDE7] text-[#12372A] border border-[#12372A]/15 uppercase tracking-wider text-[10px]">
                        {course.level}
                      </Badge>
                      {course.department && (
                        <Link
                          href="/departments"
                          className="text-xs font-semibold text-[#C69B5B] hover:underline"
                        >
                          {pickLocalized(
                            locale,
                            course.department.name,
                            course.department.name_gu
                          )}
                        </Link>
                      )}
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#12372A]">
                      {pickLocalized(locale, course.title, course.title_gu)}
                    </h3>

                    <p className="text-sm text-[#70766F] leading-relaxed">
                      {pickLocalized(
                        locale,
                        course.description,
                        course.description_gu
                      )}
                    </p>

                    {course.eligibility && (
                      <p className="text-xs text-[#252A26]/80 bg-[#F6F4ED] rounded-md px-3 py-2 border border-[#DFE4DD]">
                        <strong className="text-[#12372A]">
                          {t.common.eligibility}:
                        </strong>{" "}
                        {pickLocalized(
                          locale,
                          course.eligibility,
                          course.eligibility_gu
                        )}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#DFE4DD] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#70766F]">
                      <BookOpen className="size-3.5 text-[#C69B5B]" />
                      {t.common.duration}:{" "}
                      <strong className="text-[#12372A]">
                        {pickLocalized(
                          locale,
                          course.duration,
                          course.duration_gu
                        )}
                      </strong>
                    </span>
                    <Link
                      href="/academics"
                      className="font-semibold text-[#12372A] hover:text-[#C69B5B] inline-flex items-center gap-1"
                    >
                      {t.common.learnMore}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </CardHoverItem>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* E. WHY CHOOSE OUR COLLEGE */}
      <section className="py-16 sm:py-20 bg-[#F6F4ED] border-b border-[#DFE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                {t.home.whyChooseEyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#12372A]">
                {t.home.whyChooseHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {t.home.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <CardHoverItem
                    key={pillar.title}
                    id={`pillar-${idx}`}
                    hoveredId={hoveredPillar}
                    onHover={setHoveredPillar}
                    layoutGroup="home-pillars-hover"
                    className="p-5 space-y-3"
                  >
                    <div className="h-9 w-9 rounded-md bg-[#E7EDE7] border border-[#12372A]/15 flex items-center justify-center text-[#12372A]">
                      <Icon className="size-4 text-[#12372A]" />
                    </div>
                    <h3 className="font-heading text-sm font-bold text-[#12372A]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#70766F] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </CardHoverItem>
                );
              })}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* F. VERIFIED STATISTICS SECTION */}
      <section className="py-14 bg-[#12372A] text-[#F6F4ED] border-b border-[#C69B5B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                {t.home.statsEyebrow}
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#F6F4ED] mt-1">
                {t.home.statsHeading}
              </h2>
            </div>
            <p className="text-xs text-[#E7EDE7]/75">{t.home.statsDisclaimer}</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: t.academics.coursesHeading, val: courses.length },
              { label: t.academics.departmentsHeading, val: departments.length },
              { label: t.nav.faculty, val: faculty.length },
              { label: t.nav.facilities, val: facilities.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#C69B5B]/25 bg-[#0D2920] p-5"
              >
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#C69B5B]">
                  <NumberTicker value={stat.val} className="text-[#C69B5B]" />
                </div>
                <p className="text-xs sm:text-sm text-[#E7EDE7] mt-1.5 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CAMPUS & FACILITIES */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DFE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                  {t.home.facilitiesEyebrow}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#12372A] mt-1">
                  {t.home.facilitiesHeading}
                </h2>
              </div>
              <Button asChild variant="outline" className="bg-[#F6F4ED]">
                <Link href="/facilities">
                  {t.common.viewAll}
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredFacilities.map((facility, idx) => (
                <Link
                  key={facility.id}
                  href="/facilities"
                  className={`group rounded-lg border border-[#DFE4DD] bg-[#F6F4ED] overflow-hidden flex flex-col hover:border-[#12372A]/40 transition-colors ${
                    idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="relative h-52 w-full bg-[#E7EDE7]">
                    <Image
                      src={
                        facility.image_url || "/images/library-placeholder.svg"
                      }
                      alt={pickLocalized(locale, facility.name, facility.name_gu)}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C69B5B]">
                      {facility.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#12372A]">
                      {pickLocalized(locale, facility.name, facility.name_gu)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed line-clamp-2">
                      {pickLocalized(
                        locale,
                        facility.summary,
                        facility.summary_gu
                      )}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* H. FACULTY SECTION */}
      {featuredFaculty.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F6F4ED] border-b border-[#DFE4DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <MotionSection>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                    {t.home.facultyEyebrow}
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#12372A] mt-1">
                    {t.home.facultyHeading}
                  </h2>
                </div>
                <Button asChild variant="outline" className="bg-white">
                  <Link href="/faculty">
                    {t.common.viewAll}
                    <ArrowRight className="size-4 ml-1.5" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredFaculty.map((member) => (
                  <Link
                    key={member.id}
                    href="/faculty"
                    className="rounded-lg border border-[#DFE4DD] bg-white overflow-hidden hover:border-[#12372A]/40 transition-colors flex items-center gap-4 p-4"
                  >
                    <div className="relative h-20 w-20 rounded-md overflow-hidden bg-[#E7EDE7] border border-[#DFE4DD] shrink-0">
                      <Image
                        src={
                          member.photo_url || "/images/faculty-placeholder.svg"
                        }
                        alt={pickLocalized(
                          locale,
                          member.full_name,
                          member.full_name_gu
                        )}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      {member.department && (
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#C69B5B] truncate">
                          {pickLocalized(
                            locale,
                            member.department.name,
                            member.department.name_gu
                          )}
                        </p>
                      )}
                      <h3 className="font-heading text-base font-bold text-[#12372A] truncate">
                        {pickLocalized(
                          locale,
                          member.full_name,
                          member.full_name_gu
                        )}
                      </h3>
                      <p className="text-xs text-[#70766F] truncate">
                        {pickLocalized(
                          locale,
                          member.designation,
                          member.designation_gu
                        )}
                      </p>
                      {member.qualification && (
                        <p className="text-[11px] text-[#252A26]/75 truncate">
                          {member.qualification}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </MotionSection>
          </div>
        </section>
      )}

      {/* I. LATEST NOTICES & UPCOMING EVENTS */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DFE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Notices Board */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                      {t.home.noticesEyebrow}
                    </p>
                    <h2 className="font-heading text-2xl font-bold text-[#12372A] mt-1">
                      {t.home.noticesHeading}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {["all", "admission", "examination", "circular"].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNoticeCategory(cat)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                          noticeCategory === cat
                            ? "bg-[#12372A] text-white"
                            : "bg-[#E7EDE7] text-[#12372A] hover:bg-[#dfe6df]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F6F4ED] rounded-lg border border-[#DFE4DD] divide-y divide-[#DFE4DD]">
                  {filteredNotices.length === 0 ? (
                    <p className="p-6 text-sm text-[#70766F]">
                      {t.common.noRecords}
                    </p>
                  ) : (
                    filteredNotices.map((notice) => (
                      <div
                        key={notice.id}
                        className="p-4 sm:p-5 hover:bg-white transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {notice.is_pinned && (
                              <Badge className="bg-[#C69B5B]/20 text-[#0D2920] border border-[#C69B5B]/45 text-[10px] uppercase">
                                <Pin className="size-2.5 mr-1" />
                                {t.common.pinned}
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className="text-[10px] uppercase tracking-wider bg-white text-[#12372A]"
                            >
                              {notice.category}
                            </Badge>
                            {notice.published_at && (
                              <span className="text-xs text-[#70766F]">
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
                            className="block font-medium text-[#12372A] hover:underline text-sm sm:text-base"
                          >
                            {pickLocalized(locale, notice.title, notice.title_gu)}
                          </Link>
                        </div>

                        {notice.attachment_url ? (
                          <a
                            href={notice.attachment_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] border border-[#12372A]/25 bg-white rounded-md px-2.5 py-1.5 hover:bg-[#12372A] hover:text-white transition-colors shrink-0"
                          >
                            <Download className="size-3.5" />
                            PDF
                          </a>
                        ) : (
                          <Link
                            href={`/notices?highlight=${notice.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#70766F] hover:text-[#12372A] shrink-0"
                          >
                            <FileText className="size-3.5" />
                            {t.common.readMore}
                          </Link>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div>
                  <Link
                    href="/notices"
                    className="text-sm font-semibold text-[#12372A] hover:text-[#C69B5B] inline-flex items-center gap-1"
                  >
                    {t.common.viewAll} {t.nav.notices}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>

              {/* Events Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69B5B]">
                      {t.home.eventsEyebrow}
                    </p>
                    <h2 className="font-heading text-2xl font-bold text-[#12372A] mt-1">
                      {t.home.eventsHeading}
                    </h2>
                  </div>
                  <Link
                    href="/events"
                    className="text-sm font-semibold text-[#12372A] hover:text-[#C69B5B] inline-flex items-center gap-1"
                  >
                    {t.common.viewAll}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {highlightedEvents.length === 0 ? (
                    <div className="bg-[#F6F4ED] rounded-lg border border-[#DFE4DD] p-6 text-sm text-[#70766F]">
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
                          className="block bg-[#F6F4ED] rounded-lg border border-[#DFE4DD] p-4 hover:bg-white hover:border-[#12372A]/40 transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-14 shrink-0 rounded-md bg-[#12372A] text-white text-center py-2 border border-[#C69B5B]/30">
                              <span className="block text-[10px] uppercase tracking-wider text-[#C69B5B]">
                                {eventDate.toLocaleDateString("en-IN", {
                                  month: "short",
                                })}
                              </span>
                              <span className="block font-heading text-lg font-bold leading-tight">
                                {eventDate.toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                })}
                              </span>
                            </div>

                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant="secondary"
                                  className="text-[10px] uppercase bg-[#E7EDE7] text-[#12372A]"
                                >
                                  {isUpcoming ? t.common.upcoming : t.common.past}
                                </Badge>
                                <span className="text-[11px] uppercase tracking-wider text-[#70766F]">
                                  {event.category}
                                </span>
                              </div>
                              <h3 className="font-semibold text-sm text-[#12372A] line-clamp-2">
                                {pickLocalized(locale, event.title, event.title_gu)}
                              </h3>
                              {event.venue && (
                                <p className="text-xs text-[#70766F] inline-flex items-center gap-1">
                                  <MapPin className="size-3 text-[#C69B5B]" />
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

                {/* Gallery Preview Strip */}
                {previewGallery.length > 0 && (
                  <div className="pt-2 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#70766F]">
                        {t.home.galleryHeading}
                      </span>
                      <Link
                        href="/gallery"
                        className="font-semibold text-[#12372A] hover:text-[#C69B5B]"
                      >
                        {t.common.viewAll}
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {previewGallery.slice(0, 3).map((img) => (
                        <Link
                          key={img.id}
                          href="/gallery"
                          className="relative aspect-square rounded-md overflow-hidden border border-[#DFE4DD] bg-[#E7EDE7]"
                        >
                          <Image
                            src={img.image_url}
                            alt={pickLocalized(locale, img.title, img.title_gu)}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            sizes="120px"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* J. ADMISSIONS CTA */}
      <section className="py-16 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-xl bg-[#12372A] text-[#F6F4ED] p-8 sm:p-12 border border-[#C69B5B]/40 overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <Spotlight className="-top-32 right-0 opacity-15" />

            <div className="relative z-10 space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C69B5B]">
                <Calendar className="size-3.5" />
                <span>
                  {settings.current_academic_year || "2026-27"} —{" "}
                  {admissionBannerTitle}
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4ED]">
                {t.home.ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#E7EDE7]/85 leading-relaxed">
                {admissionBannerText}
              </p>
              <p className="text-xs text-[#E7EDE7]/70 pt-1">
                {t.home.ctaDisclaimer}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
              <Link href="/admissions#enquiry-form">
                <ShimmerButton
                  background="#0D2920"
                  shimmerColor="#C69B5B"
                  className="h-11 px-6 text-sm font-semibold"
                >
                  <span>{t.common.applyEnquiry}</span>
                  <ArrowRight className="size-4 text-[#C69B5B]" />
                </ShimmerButton>
              </Link>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#E7EDE7]/35 bg-transparent text-[#F6F4ED] hover:bg-[#F6F4ED] hover:text-[#12372A] h-11 px-6"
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
