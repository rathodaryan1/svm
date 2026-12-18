"use client";

import React from "react";
import Image from "next/image";
import { Building2, CheckCircle2, Info } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Facility } from "@/types/database";

export function FacilitiesView({ facilities }: { facilities: Facility[] }) {
  const { locale, t } = useLanguage();

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.facilitiesEyebrow}
        title={t.facilities.title}
        subtitle={t.facilities.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <Alert className="bg-[#E7EDE7] border-[#DFE4DD] text-[#12372A]">
          <Info className="size-4 text-[#12372A]" />
          <AlertDescription className="text-xs sm:text-sm text-[#252A26]">
            {t.facilities.verificationNote}
          </AlertDescription>
        </Alert>

        <div className="space-y-8">
          {facilities.map((facility, index) => (
            <article
              key={facility.id}
              className="rounded-xl border border-[#DFE4DD] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xs"
            >
              <div
                className={`relative min-h-[260px] lg:col-span-5 bg-[#E7EDE7] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={facility.image_url || "/images/library-placeholder.svg"}
                  alt={pickLocalized(locale, facility.name, facility.name_gu)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <div className="p-6 sm:p-8 lg:col-span-7 space-y-4 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C69B5B]">
                  <Building2 className="size-3.5" />
                  {facility.category}
                </span>

                <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                  {pickLocalized(locale, facility.name, facility.name_gu)}
                </h2>

                <p className="text-sm sm:text-base text-[#70766F] leading-relaxed">
                  {pickLocalized(
                    locale,
                    facility.description || facility.summary,
                    facility.description_gu || facility.summary_gu
                  )}
                </p>

                {Array.isArray(facility.highlights) &&
                  facility.highlights.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {facility.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#252A26] bg-[#F6F4ED] rounded-md px-3 py-2 border border-[#DFE4DD]"
                        >
                          <CheckCircle2 className="size-4 text-[#12372A] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
