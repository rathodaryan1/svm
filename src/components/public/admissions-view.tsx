"use client";

import React from "react";
import { Calendar, CheckCircle2, FileCheck2, Info } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { AdmissionEnquiryForm } from "@/components/forms/admission-enquiry-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type {
  AcademicCalendarEntry,
  Course,
  WebsiteSettings,
} from "@/types/database";

interface AdmissionsViewProps {
  settings: WebsiteSettings;
  courses: Course[];
  calendarDates: AcademicCalendarEntry[];
}

export function AdmissionsView({
  settings,
  courses,
  calendarDates,
}: AdmissionsViewProps) {
  const { locale, t } = useLanguage();
  const admissionDates = calendarDates.filter(
    (item) => item.event_type === "admission" || item.event_type === "academic"
  );

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={settings.current_academic_year || "2026-27"}
        title={t.admissions.title}
        subtitle={t.admissions.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <Alert className="border-[#C69B5B]/55 bg-[#E7EDE7] text-[#12372A]">
          <Info className="size-4 text-[#12372A]" />
          <AlertTitle className="font-heading font-bold">
            {t.admissions.disclaimerTitle}
          </AlertTitle>
          <AlertDescription className="text-sm text-[#252A26]/90">
            {t.admissions.disclaimerBody}
          </AlertDescription>
        </Alert>

        {/* 4-Step Procedure Timeline */}
        <section className="space-y-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#12372A]">
              {t.admissions.procedureHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.admissions.procedureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#DFE4DD] bg-white p-6 space-y-2.5 shadow-2xs"
              >
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-0.5 rounded-sm bg-[#12372A] text-[#C69B5B]">
                  {item.step}
                </span>
                <h3 className="font-heading text-base font-bold text-[#12372A]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility, Documents & Dates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-6 sm:p-7 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#12372A] flex items-center gap-2">
                <FileCheck2 className="size-5 text-[#C69B5B]" />
                {t.admissions.documentsHeading}
              </h2>
              <ul className="space-y-2.5">
                {t.admissions.documentsList.map((doc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#252A26]"
                  >
                    <CheckCircle2 className="size-4 text-[#12372A] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#DFE4DD] bg-white p-6 sm:p-7 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#12372A]">
                {t.common.eligibility} — {t.academics.coursesHeading}
              </h2>
              <div className="divide-y divide-[#DFE4DD]">
                {courses.map((c) => (
                  <div key={c.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-semibold text-sm text-[#12372A]">
                      {pickLocalized(locale, c.title, c.title_gu)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#70766F] mt-1">
                      {pickLocalized(locale, c.eligibility, c.eligibility_gu)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#C69B5B]/35 bg-[#12372A] text-[#F6F4ED] p-6 sm:p-7 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#F6F4ED] flex items-center gap-2">
                <Calendar className="size-5 text-[#C69B5B]" />
                {t.admissions.datesHeading}
              </h2>
              <div className="space-y-3">
                {admissionDates.length === 0 ? (
                  <p className="text-sm text-[#E7EDE7]">
                    {t.common.placeholderNotice}
                  </p>
                ) : (
                  admissionDates.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-lg border border-[#C69B5B]/25 bg-[#0D2920] p-4"
                    >
                      <p className="text-xs font-mono font-semibold text-[#C69B5B]">
                        {entry.start_date}
                        {entry.end_date && entry.end_date !== entry.start_date
                          ? ` – ${entry.end_date}`
                          : ""}
                      </p>
                      <p className="font-semibold text-sm text-[#F6F4ED] mt-1">
                        {pickLocalized(locale, entry.title, entry.title_gu)}
                      </p>
                      {entry.description && (
                        <p className="text-xs text-[#E7EDE7]/80 mt-1">
                          {pickLocalized(
                            locale,
                            entry.description,
                            entry.description_gu
                          )}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Online Admission Enquiry Form */}
        <section
          id="enquiry-form"
          className="rounded-xl border border-[#DFE4DD] bg-white p-6 sm:p-10 shadow-2xs space-y-6"
        >
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-heading text-2xl font-bold text-[#12372A]">
              {t.admissions.formHeading}
            </h2>
            <p className="text-sm text-[#70766F]">{t.admissions.formSub}</p>
          </div>
          <AdmissionEnquiryForm
            courses={courses}
            defaultAcademicYear={settings.current_academic_year || "2026-27"}
          />
        </section>
      </div>
    </div>
  );
}
