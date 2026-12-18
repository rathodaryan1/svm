"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Copy, FileText, Image as ImageIcon, Loader2, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import type { MediaFile } from "@/types/database";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminFilesPage() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [bucket, setBucket] = useState<"college-media" | "college-documents">("college-media");
  const [deleteTarget, setDeleteTarget] = useState<MediaFile | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/records?table=media_files");
      const json = await res.json();
      if (res.ok) setFiles(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records?table=media_files")
      .then(async (res) => ({ ok: res.ok, json: await res.json() }))
      .then(({ ok, json }) => {
        if (active && ok) setFiles(json.data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);
      formData.append("folder", "library");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Upload failed.");
        return;
      }
      toast.success(`Uploaded ${json.file_name}`);
      loadFiles();
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch("/api/admin/records", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table: "media_files", id: deleteTarget.id }),
      });
      if (!res.ok) {
        toast.error("Delete failed.");
        setDeleting(false);
        return;
      }
      toast.success("File deleted from storage.");
      setDeleteTarget(null);
      loadFiles();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            File Management
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Upload, copy public links, and manage institutional images and PDF documents in Supabase Storage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={bucket}
            onChange={(e) =>
              setBucket(e.target.value as "college-media" | "college-documents")
            }
            className="h-9 rounded-md border border-slate-300 bg-white px-3 text-xs sm:text-sm"
          >
            <option value="college-media">Images (college-media)</option>
            <option value="college-documents">PDFs / Docs (college-documents)</option>
          </select>

          <label className="inline-flex items-center gap-1.5 rounded-md bg-[#12372A] hover:bg-[#0D2920] text-white px-4 h-9 text-xs font-semibold cursor-pointer">
            {uploading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <UploadCloud className="size-4 text-[#C69B5B]" />
            )}
            <span>{uploading ? "Uploading..." : "Upload File"}</span>
            <input
              type="file"
              onChange={handleUpload}
              disabled={uploading}
              accept={
                bucket === "college-media"
                  ? "image/jpeg,image/png,image/webp,image/svg+xml"
                  : "application/pdf,.doc,.docx"
              }
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading uploaded files...
          </div>
        ) : files.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No uploaded files yet. Use the upload control above to store images or PDFs.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>File</TableHead>
                <TableHead>Bucket</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="flex items-center gap-2 font-medium text-[#12372A]">
                    {f.mime_type.startsWith("image/") ? (
                      <ImageIcon className="size-4 text-[#C69B5B]" />
                    ) : (
                      <FileText className="size-4 text-[#C69B5B]" />
                    )}
                    <a
                      href={f.public_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline truncate max-w-xs"
                    >
                      {f.file_name}
                    </a>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px]">
                      {f.bucket_name}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-slate-500">
                    {(f.file_size / 1024).toFixed(1)} KB
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {new Date(f.created_at).toLocaleDateString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => {
                          navigator.clipboard.writeText(f.public_url);
                          toast.success("Public URL copied.");
                        }}
                        title="Copy URL"
                      >
                        <Copy className="size-4 text-[#12372A]" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setDeleteTarget(f)}
                        title="Delete"
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
