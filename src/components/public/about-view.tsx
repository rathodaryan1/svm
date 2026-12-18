"use client";

import React from "react";
import { Building2, CheckCircle2, Eye, History, ShieldCheck, Target } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { MotionSection } from "@/components/ui/motion-section";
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
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.aboutEyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <MotionSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6 bg-white rounded-xl border border-[#DFE4DD] p-7 sm:p-9">
              <div className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                  {t.about.introHeading}
                </h2>
                <div className="h-0.5 w-12 bg-[#C69B5B]" />
                <p className="text-base text-[#252A26]/90 leading-relaxed">
                  {aboutSummary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#DFE4DD] space-y-3">
                <h3 className="font-heading text-xl font-bold text-[#12372A] flex items-center gap-2">
                  <History className="size-5 text-[#C69B5B]" />
                  {t.about.historyHeading}
                </h3>
                <p className="text-sm sm:text-base text-[#70766F] leading-relaxed">
                  {history}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-xl border border-[#C69B5B]/35 bg-[#12372A] text-[#F6F4ED] p-6 space-y-4">
                <h3 className="font-heading text-lg font-bold flex items-center gap-2 text-[#F6F4ED]">
                  <Building2 className="size-5 text-[#C69B5B]" />
                  {t.about.profileHeading}
                </h3>
                <dl className="space-y-3 text-sm divide-y divide-[#E7EDE7]/15">
                  <div className="pt-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                      Institution
                    </dt>
                    <dd className="font-medium text-white mt-0.5">
                      {collegeName}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                      Location
                    </dt>
                    <dd className="text-[#E7EDE7] mt-0.5">
                      {pickLocalized(locale, settings.location, settings.location_gu)}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                      Address
                    </dt>
                    <dd className="text-[#E7EDE7] mt-0.5 text-xs leading-relaxed">
                      {address}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                      Academic Session
                    </dt>
                    <dd className="text-[#E7EDE7] mt-0.5 font-mono">
                      {settings.current_academic_year || "2026-27"}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </MotionSection>

        <MotionSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-7">
              <div className="flex items-center gap-2.5 text-[#12372A] mb-3">
                <div className="h-9 w-9 rounded-md bg-[#E7EDE7] flex items-center justify-center">
                  <Eye className="size-4 text-[#12372A]" />
                </div>
                <h2 className="font-heading text-xl font-bold">
                  {t.about.visionHeading}
                </h2>
              </div>
              <p className="text-[#70766F] leading-relaxed text-sm sm:text-base">
                {vision}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFE4DD] bg-white p-7">
              <div className="flex items-center gap-2.5 text-[#12372A] mb-3">
                <div className="h-9 w-9 rounded-md bg-[#E7EDE7] flex items-center justify-center">
                  <Target className="size-4 text-[#12372A]" />
                </div>
                <h2 className="font-heading text-xl font-bold">
                  {t.about.missionHeading}
                </h2>
              </div>
              <p className="text-[#70766F] leading-relaxed text-sm sm:text-base">
                {mission}
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-xl border border-[#DFE4DD] bg-[#E7EDE7] p-7 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#12372A]">
                {t.about.objectivesHeading}
              </h2>
              <ul className="space-y-3">
                {(settings.objectives || []).map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#252A26] bg-white/80 rounded-md px-4 py-3 border border-[#DFE4DD]"
                  >
                    <CheckCircle2 className="size-4 text-[#12372A] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-[#DFE4DD] bg-white p-6 space-y-2.5">
                <h2 className="font-heading text-xl font-bold text-[#12372A]">
                  {t.about.managementHeading}
                </h2>
                <p className="text-sm text-[#70766F] leading-relaxed">
                  {managementInfo}
                </p>
              </div>

              <div className="rounded-xl border border-[#C69B5B]/45 bg-white p-6 space-y-2">
                <h3 className="font-heading text-base font-bold text-[#12372A] flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#C69B5B]" />
                  {t.about.statutoryNote}
                </h3>
                <p className="text-xs sm:text-sm text-[#70766F] leading-relaxed">
                  {affiliationNote}
                </p>
              </div>
            </div>
          </div>
        </MotionSection>
      </div>
    </div>
  );
}
