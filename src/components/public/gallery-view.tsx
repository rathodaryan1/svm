"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { GALLERY_CATEGORIES } from "@/config/site";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import type { GalleryItem } from "@/types/database";

export function GalleryView({ items }: { items: GalleryItem[] }) {
  const { locale, t } = useLanguage();
  const [category, setCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === "all") return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activeItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  return (
    <div>
      <PageHeader
        title={t.gallery.title}
        subtitle={t.gallery.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={category === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setCategory("all")}
            className={
              category === "all" ? "bg-[#142B4A] text-white" : "bg-white"
            }
          >
            {t.common.allCategories}
          </Button>
          {GALLERY_CATEGORIES.map((cat) => (
            <Button
              key={cat.value}
              variant={category === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setCategory(cat.value)}
              className={
                category === cat.value ? "bg-[#142B4A] text-white" : "bg-white"
              }
            >
              {locale === "gu" ? cat.labelGu : cat.labelEn}
            </Button>
          ))}
        </div>

        {/* Responsive Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-slate-200 p-10 text-center text-sm text-slate-500">
            {t.common.noRecords}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-[#142B4A]/45 transition-colors cursor-pointer"
              >
                <div className="relative aspect-[4/3] bg-[#F7F8FA] overflow-hidden">
                  <Image
                    src={item.image_url}
                    alt={pickLocalized(locale, item.title, item.title_gu)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[#142B4A]/0 group-hover:bg-[#142B4A]/35 transition-colors flex items-center justify-center">
                    <ZoomIn className="size-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#A9853E]">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-base font-bold text-[#142B4A] line-clamp-1">
                    {pickLocalized(locale, item.title, item.title_gu)}
                  </h2>
                  {item.caption && (
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {pickLocalized(locale, item.caption, item.caption_gu)}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0E1F36] rounded-lg overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeItem.image_url}
                alt={pickLocalized(locale, activeItem.title, activeItem.title_gu)}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="font-serif text-base font-bold truncate">
                  {pickLocalized(locale, activeItem.title, activeItem.title_gu)}
                </p>
                {activeItem.caption && (
                  <p className="text-xs text-slate-300 mt-0.5">
                    {pickLocalized(
                      locale,
                      activeItem.caption,
                      activeItem.caption_gu
                    )}
                  </p>
                )}
              </div>

              {filtered.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <span className="text-xs font-mono text-slate-300">
                    {(lightboxIndex ?? 0) + 1} / {filtered.length}
                  </span>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filtered.length
                      )
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
