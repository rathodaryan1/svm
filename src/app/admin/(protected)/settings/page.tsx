"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import type { WebsiteSettings } from "@/types/database";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { CrudModule } from "@/components/admin/crud-module";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records?table=website_settings")
      .then(async (res) => ({ ok: res.ok, json: await res.json() }))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok && Array.isArray(json.data) && json.data.length > 0) {
          setSettings(json.data[0]);
        } else {
          toast.error("Settings record not found. Run seed.sql first.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateField = <K extends keyof WebsiteSettings>(
    key: K,
    value: WebsiteSettings[K]
  ) => {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : null));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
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
          data: settings,
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        toast.error(j.error || "Failed to save settings.");
        setSaving(false);
        return;
      }
      toast.success("Website settings saved and published.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Loading website settings...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#12372A]">
          Website Settings &amp; Institutional Profile
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Configure official college branding, logo, principal message, contact information, social links, and facilities.
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="flex flex-wrap h-auto bg-white border border-[#DFE4DD] p-1">
          <TabsTrigger value="general">General &amp; Branding</TabsTrigger>
          <TabsTrigger value="about">About &amp; Principal</TabsTrigger>
          <TabsTrigger value="contact">Contact &amp; Maps</TabsTrigger>
          <TabsTrigger value="social">Social Links</TabsTrigger>
          <TabsTrigger value="facilities">Campus Facilities</TabsTrigger>
        </TabsList>

        {settings && (
          <form onSubmit={handleSaveSettings}>
            <TabsContent value="general">
              <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 space-y-5 shadow-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>College Name (English)</Label>
                    <Input
                      value={settings.college_name}
                      onChange={(e) => updateField("college_name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>College Name (Gujarati)</Label>
                    <Input
                      value={settings.college_name_gu || ""}
                      onChange={(e) => updateField("college_name_gu", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Location (English)</Label>
                    <Input
                      value={settings.location}
                      onChange={(e) => updateField("location", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Location (Gujarati)</Label>
                    <Input
                      value={settings.location_gu || ""}
                      onChange={(e) => updateField("location_gu", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Hero Title (English)</Label>
                    <Input
                      value={settings.hero_title || ""}
                      onChange={(e) => updateField("hero_title", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Hero Title (Gujarati)</Label>
                    <Input
                      value={settings.hero_title_gu || ""}
                      onChange={(e) => updateField("hero_title_gu", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FileUploadField
                    label="Official College Logo"
                    value={settings.logo_url || ""}
                    onChange={(url) => updateField("logo_url", url || null)}
                    bucket="college-media"
                    folder="branding"
                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                    helperText="Upload verified college emblem/logo (PNG or SVG recommended)."
                  />
                  <FileUploadField
                    label="Hero Campus Photograph"
                    value={settings.hero_image_url || ""}
                    onChange={(url) => updateField("hero_image_url", url || null)}
                    bucket="college-media"
                    folder="branding"
                    accept="image/jpeg,image/png,image/webp"
                  />
                </div>

                <div className="rounded-md border border-[#DFE4DD] bg-[#F6F4ED] p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold text-[#12372A]">
                      Top Announcement Bar Active
                    </Label>
                    <Switch
                      checked={settings.announcement_active}
                      onCheckedChange={(v) => updateField("announcement_active", v)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Announcement Text (English)</Label>
                      <Input
                        value={settings.announcement_text || ""}
                        onChange={(e) => updateField("announcement_text", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Announcement Text (Gujarati)</Label>
                      <Input
                        value={settings.announcement_text_gu || ""}
                        onChange={(e) =>
                          updateField("announcement_text_gu", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    {saving ? <Loader2 className="size-4 mr-2 animate-spin" /> : <Save className="size-4 mr-2" />}
                    Save General Settings
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="about">
              <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 space-y-5 shadow-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Principal Name (English)</Label>
                    <Input
                      value={settings.principal_name || ""}
                      onChange={(e) => updateField("principal_name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Principal Name (Gujarati)</Label>
                    <Input
                      value={settings.principal_name_gu || ""}
                      onChange={(e) => updateField("principal_name_gu", e.target.value)}
                    />
                  </div>
                </div>

                <FileUploadField
                  label="Principal Photograph"
                  value={settings.principal_photo_url || ""}
                  onChange={(url) => updateField("principal_photo_url", url || null)}
                  bucket="college-media"
                  folder="leadership"
                  accept="image/jpeg,image/png,image/webp"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Principal&apos;s Message (English)</Label>
                    <Textarea
                      rows={4}
                      value={settings.principal_message || ""}
                      onChange={(e) =>
                        updateField("principal_message", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Principal&apos;s Message (Gujarati)</Label>
                    <Textarea
                      rows={4}
                      value={settings.principal_message_gu || ""}
                      onChange={(e) =>
                        updateField("principal_message_gu", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>About Summary (English)</Label>
                    <Textarea
                      rows={3}
                      value={settings.about_summary || ""}
                      onChange={(e) => updateField("about_summary", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>About Summary (Gujarati)</Label>
                    <Textarea
                      rows={3}
                      value={settings.about_summary_gu || ""}
                      onChange={(e) =>
                        updateField("about_summary_gu", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Vision (English)</Label>
                    <Textarea
                      rows={3}
                      value={settings.vision || ""}
                      onChange={(e) => updateField("vision", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Mission (English)</Label>
                    <Textarea
                      rows={3}
                      value={settings.mission || ""}
                      onChange={(e) => updateField("mission", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <Label>University Affiliation &amp; Statutory Note (Verified)</Label>
                    <Textarea
                      rows={2}
                      value={settings.affiliation_note || ""}
                      onChange={(e) => updateField("affiliation_note", e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    <Save className="size-4 mr-2" />
                    Save About &amp; Leadership
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contact">
              <div className="bg-white rounded-lg border border-[#DFE4DD] p-6 space-y-5 shadow-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Official Address (English)</Label>
                    <Textarea
                      rows={2}
                      value={settings.official_address || ""}
                      onChange={(e) => updateField("official_address", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Official Address (Gujarati)</Label>
                    <Textarea
                      rows={2}
                      value={settings.official_address_gu || ""}
                      onChange={(e) =>
                        updateField("official_address_gu", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Primary Phone</Label>
                    <Input
                      value={settings.phone || ""}
                      onChange={(e) => updateField("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Official Email</Label>
                    <Input
                      value={settings.email || ""}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Admissions Email</Label>
                    <Input
                      value={settings.admissions_email || ""}
                      onChange={(e) => updateField("admissions_email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Office Hours</Label>
                    <Input
                      value={settings.office_hours || ""}
                      onChange={(e) => updateField("office_hours", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <Label>Google Maps Embed URL</Label>
                    <Input
                      value={settings.google_maps_embed_url || ""}
                      onChange={(e) =>
                        updateField("google_maps_embed_url", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    <Save className="size-4 mr-2" />
                    Save Contact Settings
                  </Button>
                </div>
              </div>
            </TabsContent>
          </form>
        )}

        <TabsContent value="social">
          <CrudModule
            config={{
              table: "social_links",
              title: "Social Media Channels",
              subtitle: "Manage verified official social media links displayed in the footer and contact page.",
              singularLabel: "Social Link",
              primaryField: "platform",
              fields: [
                { name: "platform", label: "Platform Name", type: "text", required: true, halfWidth: true },
                { name: "label", label: "Display Label", type: "text", required: true, halfWidth: true },
                { name: "url", label: "Profile URL", type: "text", required: true },
                { name: "display_order", label: "Order", type: "number", halfWidth: true },
                { name: "is_active", label: "Active", type: "switch", halfWidth: true },
              ],
            }}
          />
        </TabsContent>

        <TabsContent value="facilities">
          <CrudModule
            config={{
              table: "facilities",
              title: "Campus Facilities",
              subtitle: "Publish only verified library, classroom, laboratory, and sports facilities.",
              singularLabel: "Facility",
              primaryField: "name",
              slugSourceField: "name",
              categoryField: "category",
              hasStatus: true,
              hasFeatured: true,
              categoryOptions: [
                { value: "library", label: "Library" },
                { value: "classroom", label: "Classroom" },
                { value: "laboratory", label: "Laboratory" },
                { value: "sports", label: "Sports" },
                { value: "campus", label: "Campus" },
                { value: "infrastructure", label: "Infrastructure" },
              ],
              fields: [
                { name: "name", label: "Facility Name (English)", type: "text", required: true },
                { name: "name_gu", label: "Facility Name (Gujarati)", type: "text" },
                {
                  name: "category",
                  label: "Category",
                  type: "select",
                  halfWidth: true,
                  options: [
                    { value: "library", label: "Library" },
                    { value: "classroom", label: "Classroom" },
                    { value: "laboratory", label: "Laboratory" },
                    { value: "sports", label: "Sports" },
                    { value: "campus", label: "Campus" },
                    { value: "infrastructure", label: "Infrastructure" },
                  ],
                },
                { name: "display_order", label: "Display Order", type: "number", halfWidth: true },
                { name: "summary", label: "Summary (English)", type: "textarea" },
                { name: "summary_gu", label: "Summary (Gujarati)", type: "textarea" },
                { name: "description", label: "Full Description (English)", type: "textarea" },
                { name: "description_gu", label: "Full Description (Gujarati)", type: "textarea" },
                { name: "highlights", label: "Key Highlights (One per line)", type: "json-array" },
                { name: "image_url", label: "Facility Photograph", type: "image", folder: "facilities" },
              ],
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
