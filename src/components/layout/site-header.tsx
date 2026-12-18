"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Bell,
  ChevronDown,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  Menu,
  Phone,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import type { WebsiteSettings } from "@/types/database";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const isCampusLifeActive =
    pathname.startsWith("/facilities") ||
    pathname.startsWith("/events") ||
    pathname.startsWith("/gallery") ||
    pathname.startsWith("/student-corner") ||
    pathname.startsWith("/departments");

  const primaryLinks = [
    { label: t.nav.home, href: "/", active: pathname === "/" },
    { label: t.nav.about, href: "/about", active: pathname.startsWith("/about") },
    {
      label: t.nav.academics,
      href: "/academics",
      active: pathname.startsWith("/academics"),
    },
    {
      label: t.nav.admissions,
      href: "/admissions",
      active: pathname.startsWith("/admissions"),
    },
    {
      label: t.nav.faculty,
      href: "/faculty",
      active: pathname.startsWith("/faculty"),
    },
  ];

  const campusLifeLinks = [
    { label: t.nav.departments, href: "/departments" },
    { label: t.nav.facilities, href: "/facilities" },
    { label: t.nav.events, href: "/events" },
    { label: t.nav.gallery, href: "/gallery" },
    { label: t.nav.studentCorner, href: "/student-corner" },
  ];

  const trailingLinks = [
    {
      label: t.nav.notices,
      href: "/notices",
      active: pathname.startsWith("/notices"),
    },
    {
      label: t.nav.contact,
      href: "/contact",
      active: pathname.startsWith("/contact"),
    },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-[#F6F4ED]/95 backdrop-blur-md border-[#D8DDD6] shadow-sm"
          : "bg-[#F6F4ED] border-[#E4E7E0]"
      )}
    >
      {/* Top Emerald Institutional Bar */}
      <div className="bg-[#12372A] text-[#F6F4ED] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            {settings.announcement_active && announcementText ? (
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 rounded-sm bg-[#C69B5B] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0D2920] shrink-0">
                  <Bell className="size-3" />
                  {locale === "gu" ? "સૂચના" : "Notice"}
                </span>
                {settings.announcement_link ? (
                  <Link
                    href={settings.announcement_link}
                    className="truncate hover:text-[#C69B5B] transition-colors"
                  >
                    {announcementText}
                  </Link>
                ) : (
                  <span className="truncate">{announcementText}</span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4 text-[#E7EDE7]">
                {settings.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3 text-[#C69B5B]" />
                    {settings.phone}
                  </span>
                )}
                {settings.email && (
                  <span className="hidden sm:inline-flex items-center gap-1.5">
                    <Mail className="size-3 text-[#C69B5B]" />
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
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#C69B5B]/45 bg-[#0D2920] px-2.5 py-1 text-xs font-medium text-[#F6F4ED] hover:bg-[#194A39] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B5B]"
            >
              <Globe className="size-3.5 text-[#C69B5B]" />
              <span>{t.common.languageLabel}</span>
            </button>
            <Link
              href="/admin/login"
              className="hidden sm:inline-flex items-center gap-1 text-[#E7EDE7] hover:text-[#C69B5B] transition-colors"
            >
              <Lock className="size-3 text-[#C69B5B]" />
              <span>{t.nav.adminPortal}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] rounded-md"
          >
            <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-md border border-[#12372A]/20 bg-white flex items-center justify-center overflow-hidden shadow-2xs">
              {settings.logo_url ? (
                <Image
                  src={settings.logo_url}
                  alt={collegeName}
                  fill
                  className="object-contain p-1"
                  sizes="48px"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-[#12372A]">
                  <GraduationCap className="size-5 text-[#12372A]" />
                  <span className="text-[7px] font-bold tracking-widest uppercase text-[#C69B5B]">
                    LOGO
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="font-heading text-sm sm:text-base font-bold tracking-tight text-[#12372A] leading-tight group-hover:text-[#0D2920] transition-colors truncate max-w-[230px] sm:max-w-xs lg:max-w-[300px]">
                {collegeName}
              </p>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70766F] mt-0.5 truncate">
                {locationText}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-2.5 py-2 text-[13.5px] font-medium rounded-md transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]",
                  item.active
                    ? "text-[#12372A] font-semibold bg-[#E7EDE7]"
                    : "text-[#252A26]/85 hover:text-[#12372A] hover:bg-[#E7EDE7]/65"
                )}
              >
                {item.label}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-1 px-2.5 py-2 text-[13.5px] font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]",
                    isCampusLifeActive
                      ? "text-[#12372A] font-semibold bg-[#E7EDE7]"
                      : "text-[#252A26]/85 hover:text-[#12372A] hover:bg-[#E7EDE7]/65"
                  )}
                >
                  <span>{t.nav.campusLife}</span>
                  <ChevronDown className="size-3.5 text-[#70766F]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-52 bg-white border-[#DFE4DD] p-1.5"
              >
                {campusLifeLinks.map((sub) => (
                  <DropdownMenuItem key={sub.href} asChild>
                    <Link
                      href={sub.href}
                      className={cn(
                        "w-full cursor-pointer rounded-sm px-2.5 py-2 text-sm text-[#252A26] focus:bg-[#E7EDE7] focus:text-[#12372A]",
                        pathname.startsWith(sub.href) &&
                          "bg-[#E7EDE7] font-semibold text-[#12372A]"
                      )}
                    >
                      {sub.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {trailingLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-2.5 py-2 text-[13.5px] font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]",
                  item.active
                    ? "text-[#12372A] font-semibold bg-[#E7EDE7]"
                    : "text-[#252A26]/85 hover:text-[#12372A] hover:bg-[#E7EDE7]/65"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              asChild
              className="hidden md:inline-flex bg-[#12372A] hover:bg-[#0D2920] text-[#F6F4ED] border border-[#C69B5B]/45 h-9 px-4 rounded-md font-medium shadow-none"
            >
              <Link href="/admissions#enquiry-form">
                <span>{t.nav.admissionEnquiry}</span>
                <ArrowRight className="size-3.5 ml-1.5 text-[#C69B5B]" />
              </Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="xl:hidden border-[#12372A]/25 bg-white text-[#12372A]"
                  aria-label={t.nav.menu}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-[#F6F4ED] p-0">
                <SheetHeader className="p-5 bg-[#12372A] text-[#F6F4ED] text-left border-b-2 border-[#C69B5B]">
                  <SheetTitle className="text-[#F6F4ED] font-heading text-base leading-snug">
                    {collegeName}
                  </SheetTitle>
                  <p className="text-[11px] text-[#C69B5B] uppercase tracking-wider">
                    {locationText}
                  </p>
                </SheetHeader>

                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col p-4 gap-1 overflow-y-auto max-h-[calc(100vh-96px)]"
                >
                  {[...primaryLinks, ...trailingLinks].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                        item.active
                          ? "bg-[#12372A] text-white"
                          : "text-[#252A26] hover:bg-[#E7EDE7]"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}

                  <p className="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#70766F]">
                    {t.nav.campusLife}
                  </p>
                  {campusLifeLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        pathname.startsWith(sub.href)
                          ? "bg-[#12372A] text-white"
                          : "text-[#252A26] hover:bg-[#E7EDE7]"
                      )}
                    >
                      {sub.label}
                    </Link>
                  ))}

                  <div className="mt-4 pt-4 border-t border-[#DFE4DD] flex flex-col gap-2.5">
                    <Button
                      asChild
                      className="w-full bg-[#12372A] hover:bg-[#0D2920] text-white"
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
                      className="w-full justify-center gap-2 bg-white"
                    >
                      <Globe className="size-4 text-[#C69B5B]" />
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
      </div>
    </header>
  );
}
