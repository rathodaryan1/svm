"use client";

import React, { useMemo, useState } from "react";
import { Download, FileText, Pin, Search, Calendar } from "lucide-react";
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
    <div>
      <PageHeader
        title={t.notices.title}
        subtitle={t.notices.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative max-w-md w-full">
            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.notices.searchLabel}
              className="pl-9 bg-white"
            />
          </div>

          <select
            aria-label="Filter notices by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-[#202B38]"
          >
            <option value="all">{t.common.allCategories}</option>
            {NOTICE_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {locale === "gu" ? cat.labelGu : cat.labelEn}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-slate-200 p-10 text-center text-sm text-slate-500">
            {t.common.noRecords}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200 shadow-xs">
            {filtered.map((notice) => (
              <div
                key={notice.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F8FA]/60 transition-colors"
              >
                <div className="space-y-2 min-w-0">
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
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="size-3 text-[#A9853E]" />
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
                    className="text-left font-serif text-lg font-bold text-[#142B4A] hover:text-[#1C3B66] hover:underline cursor-pointer"
                  >
                    {pickLocalized(locale, notice.title, notice.title_gu)}
                  </button>

                  {notice.summary && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pickLocalized(locale, notice.summary, notice.summary_gu)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] cursor-pointer"
                  >
                    <FileText className="size-3.5 text-[#A9853E]" />
                    {t.common.readMore}
                  </button>
                  {notice.attachment_url && (
                    <a
                      href={notice.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1C3B66]"
                    >
                      <Download className="size-3.5 text-[#C5A15A]" />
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
                  <Badge variant="outline" className="text-[10px] uppercase">
                    {selectedNotice.category}
                  </Badge>
                  {selectedNotice.published_at && (
                    <span className="text-xs text-slate-500">
                      {new Date(selectedNotice.published_at).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "long", year: "numeric" }
                      )}
                    </span>
                  )}
                </div>
                <DialogTitle className="font-serif text-xl text-[#142B4A]">
                  {pickLocalized(
                    locale,
                    selectedNotice.title,
                    selectedNotice.title_gu
                  )}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
                {selectedNotice.summary && (
                  <p className="font-medium text-[#202B38]">
                    {pickLocalized(
                      locale,
                      selectedNotice.summary,
                      selectedNotice.summary_gu
                    )}
                  </p>
                )}
                {selectedNotice.content && (
                  <div className="whitespace-pre-line border-t border-slate-100 pt-3">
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
                      className="inline-flex items-center gap-2 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1C3B66]"
                    >
                      <Download className="size-4 text-[#C5A15A]" />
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
