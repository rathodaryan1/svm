"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import type { SocialLink, WebsiteSettings } from "@/types/database";

interface SiteFooterProps {
  settings: WebsiteSettings;
  socialLinks: SocialLink[];
}

export function SiteFooter({ settings, socialLinks }: SiteFooterProps) {
  const { locale, t } = useLanguage();

  const collegeName = pickLocalized(
    locale,
    settings.college_name,
    settings.college_name_gu
  );
  const locationText = pickLocalized(
    locale,
    settings.location,
    settings.location_gu
  );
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
  const tagline = pickLocalized(locale, settings.tagline, settings.tagline_gu);

  return (
    <footer className="bg-[#142B4A] text-slate-200 mt-auto border-t-4 border-[#C5A15A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <GraduationCap className="size-5 text-[#C5A15A]" />
              </div>
              <div>
                <h2 className="font-serif text-base font-bold text-white leading-snug">
                  {collegeName}
                </h2>
                <p className="text-xs uppercase tracking-wider text-[#D6B87A] mt-0.5">
                  {locationText}
                </p>
              </div>
            </div>
            {tagline && (
              <p className="text-sm text-slate-300 leading-relaxed">
                {tagline}
              </p>
            )}
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:border-[#C5A15A] hover:text-white transition-colors"
                  >
                    <span>{link.platform}</span>
                    <ExternalLink className="size-3 text-[#C5A15A]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6B87A] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-white transition-colors">
                  {t.nav.admissions}
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-white transition-colors">
                  {t.nav.faculty}
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">
                  {t.nav.facilities}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics & Student Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6B87A] mb-4">
              {t.footer.academicsLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/academics" className="hover:text-white transition-colors">
                  {t.nav.academics}
                </Link>
              </li>
              <li>
                <Link href="/student-corner" className="hover:text-white transition-colors">
                  {t.nav.studentCorner}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-white transition-colors">
                  {t.nav.notices}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  {t.nav.events}
                </Link>
              </li>
              <li>
                <Link href="/admissions#enquiry-form" className="hover:text-white transition-colors">
                  {t.nav.admissionEnquiry}
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white transition-colors">
                  {t.nav.adminPortal}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6B87A] mb-4">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-[#C5A15A] shrink-0 mt-0.5" />
                  <span>{address}</span>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 text-[#C5A15A] shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 text-[#C5A15A] shrink-0" />
                  <span className="break-all">{settings.email}</span>
                </li>
              )}
              {hours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="size-4 text-[#C5A15A] shrink-0 mt-0.5" />
                  <span>{hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0E1F36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © {settings.current_academic_year?.slice(0, 4) || "2026"} {collegeName}, {locationText}.{" "}
            {t.footer.rightsReserved}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
