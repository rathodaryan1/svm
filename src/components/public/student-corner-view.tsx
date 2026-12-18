"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Search,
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
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.nav.campusLife}
        title={t.studentCorner.title}
        subtitle={t.studentCorner.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                {t.studentCorner.resourcesHeading}
              </h2>
              <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="size-4 text-[#70766F] absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="pl-9 bg-white"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                category === "all"
                  ? "bg-[#12372A] text-white"
                  : "bg-white border border-[#DFE4DD] text-[#252A26] hover:bg-[#E7EDE7]"
              }`}
            >
              {t.common.allCategories}
            </button>
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  category === cat.value
                    ? "bg-[#12372A] text-white"
                    : "bg-white border border-[#DFE4DD] text-[#252A26] hover:bg-[#E7EDE7]"
                }`}
              >
                {locale === "gu" ? cat.labelGu : cat.labelEn}
              </button>
            ))}
          </div>

          {filteredResources.length === 0 ? (
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-8 text-center text-sm text-[#70766F]">
              {t.common.noRecords}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#DFE4DD] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#12372A]/40 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="text-[10px] uppercase tracking-wider bg-[#E7EDE7] text-[#12372A]"
                      >
                        {item.category.replace("_", " ")}
                      </Badge>
                      {item.academic_year && (
                        <span className="font-mono text-xs text-[#70766F]">
                          {item.academic_year}
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-base font-bold text-[#12372A] flex items-start gap-2">
                      <BookOpen className="size-4 text-[#C69B5B] shrink-0 mt-1" />
                      <span>
                        {pickLocalized(locale, item.title, item.title_gu)}
                      </span>
                    </h3>

                    {item.description && (
                      <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed">
                        {pickLocalized(
                          locale,
                          item.description,
                          item.description_gu
                        )}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#DFE4DD] flex items-center justify-between text-xs">
                    <span className="text-[#70766F]">
                      {item.semester || "General"}
                    </span>
                    {item.file_url ? (
                      <a
                        href={item.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#12372A] hover:text-[#C69B5B]"
                      >
                        <Download className="size-3.5" />
                        {t.common.downloadPdf}
                      </a>
                    ) : item.external_url ? (
                      <a
                        href={item.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#12372A] hover:text-[#C69B5B]"
                      >
                        <ExternalLink className="size-3.5" />
                        {t.common.openLink}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#70766F]/70">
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
            <h2 className="font-heading text-2xl font-bold text-[#12372A] flex items-center gap-2.5">
              <Calendar className="size-5 text-[#C69B5B]" />
              {t.studentCorner.calendarHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
          </div>

          <div className="rounded-xl border border-[#DFE4DD] bg-white overflow-hidden">
            <div className="divide-y divide-[#DFE4DD]">
              {calendar.map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F6F4ED]/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-[10px] uppercase tracking-wider bg-[#E7EDE7] text-[#12372A] border-[#12372A]/15"
                      >
                        {entry.event_type}
                      </Badge>
                      <span className="text-xs font-mono text-[#70766F]">
                        {entry.academic_year}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base text-[#12372A]">
                      {pickLocalized(locale, entry.title, entry.title_gu)}
                    </h3>
                    {entry.description && (
                      <p className="text-xs sm:text-sm text-[#70766F]">
                        {pickLocalized(
                          locale,
                          entry.description,
                          entry.description_gu
                        )}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 rounded-md bg-[#12372A] text-[#F6F4ED] px-3.5 py-2 text-xs font-mono font-semibold">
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
