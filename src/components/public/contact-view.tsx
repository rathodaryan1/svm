"use client";

import React from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import type { SocialLink, WebsiteSettings } from "@/types/database";

interface ContactViewProps {
  settings: WebsiteSettings;
  socialLinks: SocialLink[];
}

export function ContactView({ settings, socialLinks }: ContactViewProps) {
  const { locale, t } = useLanguage();

  const address = pickLocalized(
    locale,
    settings.official_address,
    settings.official_address_gu
  );
  const hours = pickLocalized(
    locale,
    settings.office_hours,
    settings.office_hours_gu
  );

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.footer.contactInfo}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#C69B5B]/35 bg-[#12372A] text-[#F6F4ED] p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-[#C69B5B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                    {t.contact.addressLabel}
                  </h2>
                  <p className="text-sm font-medium text-white mt-1 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="size-5 text-[#C69B5B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                    {t.contact.phoneLabel}
                  </h2>
                  <p className="text-sm text-white mt-1">{settings.phone}</p>
                  {settings.secondary_phone && (
                    <p className="text-xs text-[#E7EDE7]/80 mt-0.5">
                      {settings.secondary_phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="size-5 text-[#C69B5B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                    {t.contact.emailLabel}
                  </h2>
                  <p className="text-sm text-white mt-1 break-all">
                    {settings.email}
                  </p>
                  {settings.admissions_email && (
                    <p className="text-xs text-[#E7EDE7]/80 mt-0.5 break-all">
                      Admissions: {settings.admissions_email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="size-5 text-[#C69B5B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                    {t.contact.hoursLabel}
                  </h2>
                  <p className="text-sm text-white mt-1">{hours}</p>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="pt-4 border-t border-[#E7EDE7]/15 space-y-2">
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#C69B5B]">
                    {t.contact.socialLabel}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {socialLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-[#E7EDE7]/20 bg-[#0D2920] px-3 py-1.5 text-xs font-medium text-[#F6F4ED] hover:border-[#C69B5B]"
                      >
                        <span>{link.platform}</span>
                        <ExternalLink className="size-3 text-[#C69B5B]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#DFE4DD] bg-white p-6 sm:p-8 shadow-2xs space-y-5">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                {t.contact.formHeading}
              </h2>
              <p className="text-sm text-[#70766F] mt-1">{t.contact.formSub}</p>
            </div>
            <ContactForm />
          </div>
        </div>

        {settings.google_maps_embed_url && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-xl font-bold text-[#12372A]">
                {t.contact.mapHeading}
              </h2>
              {settings.google_maps_link && (
                <a
                  href={settings.google_maps_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] hover:text-[#C69B5B]"
                >
                  Open in Google Maps
                  <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
            <div className="rounded-xl border border-[#DFE4DD] overflow-hidden bg-[#E7EDE7] h-80 sm:h-96">
              <iframe
                title="Swami Vivekanand College Palitana Location"
                src={settings.google_maps_embed_url}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
