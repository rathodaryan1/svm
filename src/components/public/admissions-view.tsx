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
    <div>
      <PageHeader
        title={t.admissions.title}
        subtitle={t.admissions.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Important Disclaimer */}
        <Alert className="border-[#C5A15A]/50 bg-[#C5A15A]/10 text-[#142B4A]">
          <Info className="size-4 text-[#A9853E]" />
          <AlertTitle className="font-serif font-bold">
            {t.admissions.disclaimerTitle}
          </AlertTitle>
          <AlertDescription className="text-sm text-[#202B38]/90">
            {t.admissions.disclaimerBody}
          </AlertDescription>
        </Alert>

        {/* Admission Procedure */}
        <section className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.admissions.procedureHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.admissions.procedureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-5 space-y-2"
              >
                <span className="inline-block font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#142B4A] text-[#D6B87A]">
                  {item.step}
                </span>
                <h3 className="font-serif text-base font-bold text-[#142B4A]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility, Documents & Dates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#142B4A] flex items-center gap-2">
                <FileCheck2 className="size-5 text-[#A9853E]" />
                {t.admissions.documentsHeading}
              </h2>
              <ul className="space-y-2.5">
                {t.admissions.documentsList.map((doc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="size-4 text-[#A9853E] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#142B4A]">
                {t.common.eligibility} — {t.academics.coursesHeading}
              </h2>
              <div className="divide-y divide-slate-100">
                {courses.map((c) => (
                  <div key={c.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-semibold text-sm text-[#142B4A]">
                      {pickLocalized(locale, c.title, c.title_gu)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {pickLocalized(locale, c.eligibility, c.eligibility_gu)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#142B4A] flex items-center gap-2">
                <Calendar className="size-5 text-[#A9853E]" />
                {t.admissions.datesHeading}
              </h2>
              <div className="space-y-3">
                {admissionDates.length === 0 ? (
                  <p className="text-sm text-slate-600">
                    {t.common.placeholderNotice}
                  </p>
                ) : (
                  admissionDates.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-md border border-slate-200 bg-white p-3.5"
                    >
                      <p className="text-xs font-mono font-semibold text-[#A9853E]">
                        {entry.start_date}
                        {entry.end_date && entry.end_date !== entry.start_date
                          ? ` – ${entry.end_date}`
                          : ""}
                      </p>
                      <p className="font-semibold text-sm text-[#142B4A] mt-0.5">
                        {pickLocalized(locale, entry.title, entry.title_gu)}
                      </p>
                      {entry.description && (
                        <p className="text-xs text-slate-600 mt-1">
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
          className="rounded-lg border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6"
        >
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.admissions.formHeading}
            </h2>
            <p className="text-sm text-slate-600">{t.admissions.formSub}</p>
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
