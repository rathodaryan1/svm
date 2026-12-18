"use client";

import React, { useState } from "react";
import { Loader2, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FileUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string, fileName?: string) => void;
  bucket: "college-media" | "college-documents";
  folder: string;
  accept: string;
  helperText?: string;
}

export function FileUploadField({
  label,
  value,
  onChange,
  bucket,
  folder,
  accept,
  helperText,
}: FileUploadFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);
      formData.append("folder", folder);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.error || "File upload failed.");
        return;
      }

      onChange(payload.public_url, payload.file_name);
      toast.success(`Uploaded ${payload.file_name}`);
    } catch {
      toast.error("Upload failed. Check Supabase Storage configuration.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste URL or upload file..."
          className="flex-1"
        />
        <label className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-[#F6F4ED] px-3 h-9 text-xs font-semibold text-[#12372A] hover:bg-slate-200/70 cursor-pointer shrink-0">
          {uploading ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <UploadCloud className="size-3.5 text-[#C69B5B]" />
              Upload
            </>
          )}
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onChange("")}
            aria-label="Clear file URL"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>
      {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
    </div>
  );
}
