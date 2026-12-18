"use client";

import React from "react";
import { Building2, CheckCircle2, Eye, Target, ShieldCheck, History } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import type { WebsiteSettings } from "@/types/database";

export function AboutView({ settings }: { settings: WebsiteSettings }) {
  const { locale, t } = useLanguage();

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
  const history = pickLocalized(locale, settings.history, settings.history_gu);
  const vision = pickLocalized(locale, settings.vision, settings.vision_gu);
  const mission = pickLocalized(locale, settings.mission, settings.mission_gu);
  const managementInfo = pickLocalized(
    locale,
    settings.management_info,
    settings.management_info_gu
  );
  const affiliationNote = pickLocalized(
    locale,
    settings.affiliation_note,
    settings.affiliation_note_gu
  );
  const address = pickLocalized(
    locale,
    settings.official_address,
    settings.official_address_gu
  );

  return (
    <div>
      <PageHeader
        title={t.about.title}
        subtitle={t.about.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Introduction & Institutional Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.about.introHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A]" />
            <p className="text-base text-[#202B38]/90 leading-relaxed">
              {aboutSummary}
            </p>

            <div className="pt-4 space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#142B4A] flex items-center gap-2">
                <History className="size-5 text-[#A9853E]" />
                {t.about.historyHeading}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {history}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#142B4A] flex items-center gap-2">
                <Building2 className="size-5 text-[#A9853E]" />
                {t.about.profileHeading}
              </h3>
              <dl className="space-y-3 text-sm divide-y divide-slate-200">
                <div className="pt-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Institution
                  </dt>
                  <dd className="font-medium text-[#142B4A] mt-0.5">
                    {collegeName}
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </dt>
                  <dd className="text-slate-700 mt-0.5">
                    {pickLocalized(locale, settings.location, settings.location_gu)}
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Address
                  </dt>
                  <dd className="text-slate-700 mt-0.5">{address}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Academic Session
                  </dt>
                  <dd className="text-slate-700 mt-0.5">
                    {settings.current_academic_year || "2026-27"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-slate-200 bg-white p-7 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#142B4A] mb-3">
              <Eye className="size-5 text-[#C5A15A]" />
              <h2 className="font-serif text-xl font-bold">
                {t.about.visionHeading}
              </h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {vision}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-7 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#142B4A] mb-3">
              <Target className="size-5 text-[#C5A15A]" />
              <h2 className="font-serif text-xl font-bold">
                {t.about.missionHeading}
              </h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {mission}
            </p>
          </div>
        </div>

        {/* Objectives & Management */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-[#F7F8FA] p-7 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#142B4A]">
              {t.about.objectivesHeading}
            </h2>
            <ul className="space-y-3">
              {(settings.objectives || []).map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="size-4 text-[#A9853E] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-2.5">
              <h2 className="font-serif text-xl font-bold text-[#142B4A]">
                {t.about.managementHeading}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {managementInfo}
              </p>
            </div>

            <div className="rounded-lg border border-[#C5A15A]/40 bg-[#C5A15A]/10 p-6 space-y-2">
              <h3 className="font-serif text-base font-bold text-[#142B4A] flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#A9853E]" />
                {t.about.statutoryNote}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {affiliationNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
