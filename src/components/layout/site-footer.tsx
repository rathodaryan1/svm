"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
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
    <footer className="bg-[#0D2920] text-[#E7EDE7] mt-auto border-t-2 border-[#C69B5B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="relative h-10 w-10 rounded-md bg-[#12372A] border border-[#C69B5B]/40 flex items-center justify-center shrink-0 overflow-hidden">
                {settings.logo_url ? (
                  <Image
                    src={settings.logo_url}
                    alt={collegeName}
                    fill
                    className="object-contain p-1"
                    sizes="40px"
                  />
                ) : (
                  <GraduationCap className="size-5 text-[#C69B5B]" />
                )}
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-[#F6F4ED] leading-snug">
                  {collegeName}
                </h2>
                <p className="text-[11px] uppercase tracking-wider text-[#C69B5B] mt-0.5">
                  {locationText}
                </p>
              </div>
            </div>
            {tagline && (
              <p className="text-sm text-[#E7EDE7]/80 leading-relaxed">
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
                    className="inline-flex items-center gap-1 rounded-sm border border-[#E7EDE7]/20 bg-[#12372A] px-2.5 py-1 text-xs text-[#F6F4ED] hover:border-[#C69B5B] hover:text-[#C69B5B] transition-colors"
                  >
                    <span>{link.platform}</span>
                    <ExternalLink className="size-3 text-[#C69B5B]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B5B] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7EDE7]/85">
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
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B5B] mb-4">
              {t.footer.academicsLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7EDE7]/85">
              <li>
                <Link href="/academics" className="hover:text-white transition-colors">
                  {t.nav.academics}
                </Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-white transition-colors">
                  {t.nav.departments}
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
                <Link href="/admin/login" className="hover:text-white transition-colors">
                  {t.nav.adminPortal}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69B5B] mb-4">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-3 text-sm text-[#E7EDE7]/85">
              {address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-[#C69B5B] shrink-0 mt-0.5" />
                  <span>{address}</span>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 text-[#C69B5B] shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 text-[#C69B5B] shrink-0" />
                  <span className="break-all">{settings.email}</span>
                </li>
              )}
              {hours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="size-4 text-[#C69B5B] shrink-0 mt-0.5" />
                  <span>{hours}</span>
                </li>
              )}
              {settings.google_maps_link && (
                <li className="pt-1">
                  <a
                    href={settings.google_maps_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69B5B] hover:underline"
                  >
                    <span>View Campus Map</span>
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="border-t border-[#E7EDE7]/10 bg-[#091D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E7EDE7]/65">
          <p>
            © {settings.current_academic_year?.slice(0, 4) || "2026"}{" "}
            {collegeName}, {locationText}. {t.footer.rightsReserved}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-[#F6F4ED]">
              Sitemap
            </Link>
            <span>•</span>
            <span>{t.footer.disclaimer}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
