import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbLabel?: string;
  homeLabel?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  homeLabel = "Home",
}: PageHeaderProps) {
  return (
    <section className="bg-[#142B4A] text-white border-b-4 border-[#C5A15A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-4"
        >
          <Link href="/" className="hover:text-white transition-colors">
            {homeLabel}
          </Link>
          <ChevronRight className="size-3.5 text-[#C5A15A]" />
          <span className="text-[#D6B87A]">{breadcrumbLabel || title}</span>
        </nav>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-200 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
