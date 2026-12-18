import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbLabel?: string;
  homeLabel?: string;
  eyebrow?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  homeLabel = "Home",
  eyebrow,
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#12372A] text-[#F6F4ED] border-b-2 border-[#C69B5B] overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E7EDE7 1px, transparent 1px), linear-gradient(to bottom, #E7EDE7 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#E7EDE7]/75 mb-4"
        >
          <Link href="/" className="hover:text-[#F6F4ED] transition-colors">
            {homeLabel}
          </Link>
          <ChevronRight className="size-3.5 text-[#C69B5B]" />
          <span className="text-[#C69B5B]">{breadcrumbLabel || title}</span>
        </nav>

        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C69B5B] mb-2">
            {eyebrow}
          </p>
        )}

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F6F4ED] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#E7EDE7]/85 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
