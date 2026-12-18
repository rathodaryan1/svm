"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Download, FileText, Pin, Search } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { NOTICE_CATEGORIES } from "@/config/site";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Notice } from "@/types/database";

export function NoticesView({ notices }: { notices: Notice[] }) {
  const { locale, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notices.filter((notice) => {
      const catMatch = category === "all" || notice.category === category;
      const textMatch =
        !q ||
        notice.title.toLowerCase().includes(q) ||
        (notice.title_gu || "").toLowerCase().includes(q) ||
        (notice.summary || "").toLowerCase().includes(q) ||
        (notice.content || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [notices, search, category]);

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.noticesEyebrow}
        title={t.notices.title}
        subtitle={t.notices.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          <div className="relative max-w-md w-full">
            <Search className="size-4 text-[#70766F] absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.notices.searchLabel}
              className="pl-9 bg-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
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
            {NOTICE_CATEGORIES.map((cat) => (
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
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#DFE4DD] bg-white p-10 text-center text-sm text-[#70766F]">
            {t.common.noRecords}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#DFE4DD] divide-y divide-[#DFE4DD] shadow-2xs">
            {filtered.map((notice) => (
              <div
                key={notice.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F6F4ED]/60 transition-colors"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.is_pinned && (
                      <Badge className="bg-[#C69B5B]/20 text-[#0D2920] border border-[#C69B5B]/50 text-[10px] uppercase">
                        <Pin className="size-2.5 mr-1" />
                        {t.common.pinned}
                      </Badge>
                    )}
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase tracking-wider bg-[#E7EDE7] text-[#12372A] border-[#12372A]/15"
                    >
                      {notice.category}
                    </Badge>
                    {notice.published_at && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#70766F]">
                        <Calendar className="size-3 text-[#C69B5B]" />
                        {new Date(notice.published_at).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="text-left font-heading text-lg font-bold text-[#12372A] hover:underline cursor-pointer"
                  >
                    {pickLocalized(locale, notice.title, notice.title_gu)}
                  </button>

                  {notice.summary && (
                    <p className="text-sm text-[#70766F] leading-relaxed">
                      {pickLocalized(locale, notice.summary, notice.summary_gu)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE4DD] bg-[#F6F4ED] px-3 py-1.5 text-xs font-semibold text-[#12372A] hover:bg-[#E7EDE7] cursor-pointer"
                  >
                    <FileText className="size-3.5 text-[#C69B5B]" />
                    {t.common.readMore}
                  </button>
                  {notice.attachment_url && (
                    <a
                      href={notice.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#12372A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0D2920]"
                    >
                      <Download className="size-3.5 text-[#C69B5B]" />
                      {t.common.downloadPdf}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(selectedNotice)}
        onOpenChange={(open) => !open && setSelectedNotice(null)}
      >
        <DialogContent className="sm:max-w-xl bg-white">
          {selectedNotice && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase bg-[#E7EDE7] text-[#12372A]"
                  >
                    {selectedNotice.category}
                  </Badge>
                  {selectedNotice.published_at && (
                    <span className="text-xs text-[#70766F]">
                      {new Date(selectedNotice.published_at).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "long", year: "numeric" }
                      )}
                    </span>
                  )}
                </div>
                <DialogTitle className="font-heading text-xl text-[#12372A]">
                  {pickLocalized(
                    locale,
                    selectedNotice.title,
                    selectedNotice.title_gu
                  )}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 text-sm text-[#252A26] leading-relaxed">
                {selectedNotice.summary && (
                  <p className="font-medium text-[#12372A]">
                    {pickLocalized(
                      locale,
                      selectedNotice.summary,
                      selectedNotice.summary_gu
                    )}
                  </p>
                )}
                {selectedNotice.content && (
                  <div className="whitespace-pre-line border-t border-[#DFE4DD] pt-3 text-[#70766F]">
                    {pickLocalized(
                      locale,
                      selectedNotice.content,
                      selectedNotice.content_gu
                    )}
                  </div>
                )}

                {selectedNotice.attachment_url && (
                  <div className="pt-2">
                    <a
                      href={selectedNotice.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#12372A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D2920]"
                    >
                      <Download className="size-4 text-[#C69B5B]" />
                      {selectedNotice.attachment_name || t.common.downloadPdf}
                    </a>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
