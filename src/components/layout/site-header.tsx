"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell,
  Globe,
  GraduationCap,
  Menu,
  Phone,
  Mail,
  ArrowRight,
  Lock,
} from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import type { WebsiteSettings } from "@/types/database";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  settings: WebsiteSettings;
}

export function SiteHeader({ settings }: SiteHeaderProps) {
  const pathname = usePathname();
  const { locale, t, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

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
  const announcementText = pickLocalized(
    locale,
    settings.announcement_text,
    settings.announcement_text_gu
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs">
      {/* Top Utility & Announcement Strip */}
      <div className="bg-[#142B4A] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            {settings.announcement_active && announcementText ? (
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 rounded bg-[#C5A15A] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#142B4A] shrink-0">
                  <Bell className="size-3" />
                  {locale === "gu" ? "સૂચના" : "Notice"}
                </span>
                {settings.announcement_link ? (
                  <Link
                    href={settings.announcement_link}
                    className="truncate hover:text-[#D6B87A] transition-colors"
                  >
                    {announcementText}
                  </Link>
                ) : (
                  <span className="truncate">{announcementText}</span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4 text-slate-200">
                {settings.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3 text-[#C5A15A]" />
                    {settings.phone}
                  </span>
                )}
                {settings.email && (
                  <span className="hidden sm:inline-flex items-center gap-1.5">
                    <Mail className="size-3 text-[#C5A15A]" />
                    {settings.email}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Globe className="size-3.5 text-[#C5A15A]" />
              <span>{t.common.languageLabel}</span>
            </button>
            <Link
              href="/admin/login"
              className="hidden sm:inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
            >
              <Lock className="size-3 text-[#C5A15A]" />
              <span>{t.nav.adminPortal}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3.5">
          {/* Logo & Institutional Identity */}
          <Link
            href="/"
            className="flex items-center gap-3.5 min-w-0 group focus:outline-none"
          >
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-md border border-slate-200 bg-[#F7F8FA] flex items-center justify-center overflow-hidden">
              {settings.logo_url ? (
                <Image
                  src={settings.logo_url}
                  alt={collegeName}
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-[#142B4A]">
                  <GraduationCap className="size-6 text-[#142B4A]" />
                  <span className="text-[8px] font-semibold tracking-widest uppercase text-[#A9853E] mt-0.5">
                    LOGO
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#142B4A] leading-snug group-hover:text-[#1C3B66] transition-colors truncate">
                {collegeName}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#A9853E] mt-0.5 truncate">
                {locationText}
              </p>
            </div>
          </Link>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              asChild
              className="hidden md:inline-flex bg-[#142B4A] hover:bg-[#1C3B66] text-white h-9 px-4 rounded-md font-medium shadow-none"
            >
              <Link href="/admissions#enquiry-form">
                <span>{t.nav.admissionEnquiry}</span>
                <ArrowRight className="size-4 ml-1 text-[#C5A15A]" />
              </Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden border-slate-300 text-[#142B4A]"
                  aria-label={t.nav.menu}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white p-0">
                <SheetHeader className="p-5 bg-[#142B4A] text-white text-left">
                  <SheetTitle className="text-white font-serif text-base leading-snug">
                    {collegeName}
                  </SheetTitle>
                  <p className="text-xs text-[#D6B87A] uppercase tracking-wider">
                    {locationText}
                  </p>
                </SheetHeader>

                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col p-4 gap-1"
                >
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[#142B4A] text-white"
                            : "text-[#202B38] hover:bg-[#F7F8FA]"
                        )}
                      >
                        {t.nav[item.key]}
                      </Link>
                    );
                  })}

                  <Link
                    href="/events"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      pathname.startsWith("/events")
                        ? "bg-[#142B4A] text-white"
                        : "text-[#202B38] hover:bg-[#F7F8FA]"
                    )}
                  >
                    {t.nav.events}
                  </Link>

                  <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
                    <Button
                      asChild
                      className="w-full bg-[#142B4A] hover:bg-[#1C3B66] text-white"
                    >
                      <Link
                        href="/admissions#enquiry-form"
                        onClick={() => setMobileOpen(false)}
                      >
                        {t.nav.admissionEnquiry}
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        toggleLocale();
                        setMobileOpen(false);
                      }}
                      className="w-full justify-center gap-2"
                    >
                      <Globe className="size-4 text-[#A9853E]" />
                      {t.common.languageLabel}
                    </Button>
                    <Button variant="ghost" asChild className="w-full">
                      <Link
                        href="/admin/login"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Lock className="size-4 mr-1.5" />
                        {t.nav.adminPortal}
                      </Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-between border-t border-slate-100 py-1.5"
        >
          <ul className="flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center px-3 py-2 text-[13.5px] font-medium rounded-md transition-colors relative",
                      isActive
                        ? "text-[#142B4A] bg-[#F7F8FA] font-semibold"
                        : "text-[#202B38]/85 hover:text-[#142B4A] hover:bg-[#F7F8FA]"
                    )}
                  >
                    {t.nav[item.key]}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-[#C5A15A] rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/events"
                className={cn(
                  "inline-flex items-center px-3 py-2 text-[13.5px] font-medium rounded-md transition-colors relative",
                  pathname.startsWith("/events")
                    ? "text-[#142B4A] bg-[#F7F8FA] font-semibold"
                    : "text-[#202B38]/85 hover:text-[#142B4A] hover:bg-[#F7F8FA]"
                )}
              >
                {t.nav.events}
                {pathname.startsWith("/events") && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-[#C5A15A] rounded-full" />
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
