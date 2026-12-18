"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Search,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { RESOURCE_CATEGORIES } from "@/config/site";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type {
  AcademicCalendarEntry,
  StudentResource,
} from "@/types/database";

interface StudentCornerViewProps {
  resources: StudentResource[];
  calendar: AcademicCalendarEntry[];
}

export function StudentCornerView({
  resources,
  calendar,
}: StudentCornerViewProps) {
  const { locale, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((res) => {
      const catMatch = category === "all" || res.category === category;
      const textMatch =
        !q ||
        res.title.toLowerCase().includes(q) ||
        (res.title_gu || "").toLowerCase().includes(q) ||
        (res.description || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [resources, search, category]);

  return (
    <div>
      <PageHeader
        title={t.studentCorner.title}
        subtitle={t.studentCorner.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Downloads, Syllabus, Timetables, Forms, Results */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
                {t.studentCorner.resourcesHeading}
              </h2>
              <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.common.searchPlaceholder}
                  className="pl-9 bg-white"
                />
              </div>
              <select
                aria-label="Filter by Resource Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-[#202B38]"
              >
                <option value="all">{t.common.allCategories}</option>
                {RESOURCE_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {locale === "gu" ? cat.labelGu : cat.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredResources.length === 0 ? (
            <div className="rounded-lg border border-slate-200 p-8 text-center text-sm text-slate-500">
              {t.common.noRecords}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="text-[10px] uppercase tracking-wider bg-[#142B4A]/8 text-[#142B4A]"
                      >
                        {item.category.replace("_", " ")}
                      </Badge>
                      {item.academic_year && (
                        <span className="font-mono text-xs text-slate-500">
                          {item.academic_year}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-base font-bold text-[#142B4A] flex items-start gap-2">
                      <BookOpen className="size-4 text-[#A9853E] shrink-0 mt-1" />
                      <span>
                        {pickLocalized(locale, item.title, item.title_gu)}
                      </span>
                    </h3>

                    {item.description && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {pickLocalized(
                          locale,
                          item.description,
                          item.description_gu
                        )}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {item.semester || "General"}
                    </span>
                    {item.file_url ? (
                      <a
                        href={item.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#142B4A] hover:text-[#A9853E]"
                      >
                        <Download className="size-3.5" />
                        {t.common.downloadPdf}
                      </a>
                    ) : item.external_url ? (
                      <a
                        href={item.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#142B4A] hover:text-[#A9853E]"
                      >
                        <ExternalLink className="size-3.5" />
                        {t.common.openLink}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <FileText className="size-3.5" />
                        Pending Upload
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Academic Calendar */}
        <section className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#142B4A] flex items-center gap-2.5">
              <Calendar className="size-5 text-[#A9853E]" />
              {t.studentCorner.calendarHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
          </div>

          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="divide-y divide-slate-100">
              {calendar.map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-[10px] uppercase tracking-wider"
                      >
                        {entry.event_type}
                      </Badge>
                      <span className="text-xs font-mono text-slate-500">
                        {entry.academic_year}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base text-[#142B4A]">
                      {pickLocalized(locale, entry.title, entry.title_gu)}
                    </h3>
                    {entry.description && (
                      <p className="text-xs sm:text-sm text-slate-600">
                        {pickLocalized(
                          locale,
                          entry.description,
                          entry.description_gu
                        )}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 rounded-md bg-[#F7F8FA] border border-slate-200 px-3 py-2 text-xs font-mono font-semibold text-[#142B4A]">
                    {entry.start_date}
                    {entry.end_date && entry.end_date !== entry.start_date
                      ? ` → ${entry.end_date}`
                      : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
