"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import type { WebsiteSettings } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const SEO_PAGES = [
  { key: "home", label: "Home Page (/)" },
  { key: "about", label: "About Us (/about)" },
  { key: "academics", label: "Academics (/academics)" },
  { key: "departments", label: "Departments (/departments)" },
  { key: "admissions", label: "Admissions (/admissions)" },
  { key: "faculty", label: "Faculty (/faculty)" },
  { key: "facilities", label: "Facilities (/facilities)" },
  { key: "student-corner", label: "Student Corner (/student-corner)" },
  { key: "notices", label: "Notices (/notices)" },
  { key: "events", label: "Events (/events)" },
  { key: "gallery", label: "Gallery (/gallery)" },
  { key: "contact", label: "Contact (/contact)" },
];

export default function AdminSeoPage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records?table=website_settings")
      .then(async (res) => ({ ok: res.ok, json: await res.json() }))
      .then(({ ok, json }) => {
        if (active && ok && json.data?.[0]) {
          setSettings(json.data[0]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: "website_settings",
          id: settings.id,
          data: {
            seo_default_title: settings.seo_default_title,
            seo_default_description: settings.seo_default_description,
            seo_keywords: settings.seo_keywords,
            og_image_url: settings.og_image_url,
            page_seo: settings.page_seo || {},
          },
        }),
      });
      if (!res.ok) {
        toast.error("Failed to update SEO metadata.");
        return;
      }
      toast.success("SEO configuration saved.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Loading SEO settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            SEO Management
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage global search metadata, Open Graph tags, and page-specific SEO overrides.
          </p>
        </div>
        <Button
          type="submit"
          disabled={saving}
          className="bg-[#12372A] hover:bg-[#0D2920] text-white shrink-0"
        >
          {saving ? <Loader2 className="size-4 mr-2 animate-spin" /> : <Save className="size-4 mr-2" />}
          Save SEO Settings
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 space-y-4 shadow-xs">
        <h2 className="font-heading text-lg font-bold text-[#12372A]">
          Global Search &amp; Open Graph Defaults
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Default Meta Title</Label>
            <Input
              value={settings.seo_default_title || ""}
              onChange={(e) =>
                setSettings({ ...settings, seo_default_title: e.target.value })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label>Default Open Graph Image URL</Label>
            <Input
              value={settings.og_image_url || ""}
              onChange={(e) =>
                setSettings({ ...settings, og_image_url: e.target.value })
              }
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label>Default Meta Description</Label>
            <Textarea
              rows={2}
              value={settings.seo_default_description || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  seo_default_description: e.target.value,
                })
              }
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label>Keywords (Comma Separated)</Label>
            <Input
              value={settings.seo_keywords || ""}
              onChange={(e) =>
                setSettings({ ...settings, seo_keywords: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 space-y-4 shadow-xs">
        <h2 className="font-heading text-lg font-bold text-[#12372A]">
          Per-Page SEO Overrides
        </h2>
        <div className="space-y-4">
          {SEO_PAGES.map((pg) => {
            const current = settings.page_seo?.[pg.key] || {};
            return (
              <div
                key={pg.key}
                className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-4 grid grid-cols-1 md:grid-cols-2 gap-3"
              >
                <p className="md:col-span-2 text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                  {pg.label}
                </p>
                <Input
                  placeholder="Custom page title"
                  value={current.title || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      page_seo: {
                        ...settings.page_seo,
                        [pg.key]: { ...current, title: e.target.value },
                      },
                    })
                  }
                />
                <Input
                  placeholder="Custom meta description"
                  value={current.description || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      page_seo: {
                        ...settings.page_seo,
                        [pg.key]: { ...current, description: e.target.value },
                      },
                    })
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </form>
  );
}
