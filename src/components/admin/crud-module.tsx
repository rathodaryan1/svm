"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Edit,
  Eye,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { slugify } from "@/lib/validations/forms";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "datetime"
  | "select"
  | "switch"
  | "image"
  | "document"
  | "json-array";

export interface FieldOption {
  value: string;
  label: string;
}

export interface CrudField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: FieldOption[];
  relationTable?: string;
  relationLabelKey?: string;
  folder?: string;
  halfWidth?: boolean;
}

export interface CrudModuleConfig {
  table: string;
  title: string;
  subtitle: string;
  singularLabel: string;
  primaryField: string;
  slugSourceField?: string;
  categoryField?: string;
  categoryOptions?: FieldOption[];
  hasStatus?: boolean;
  hasFeatured?: boolean;
  fields: CrudField[];
}

export function CrudModule({ config }: { config: CrudModuleConfig }) {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [relations, setRelations] = useState<Record<string, FieldOption[]>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});

  const [previewRow, setPreviewRow] = useState<Record<string, unknown> | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadDataFromApi = useCallback(async () => {
    const res = await fetch(
      `/api/admin/records?table=${encodeURIComponent(config.table)}`
    );
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || "Failed to load records.");
    }

    const nextRelations: Record<string, FieldOption[]> = {};
    const relationFields = config.fields.filter((f) => f.relationTable);
    for (const rf of relationFields) {
      if (!rf.relationTable) continue;
      const rRes = await fetch(
        `/api/admin/records?table=${encodeURIComponent(rf.relationTable)}`
      );
      const rJson = await rRes.json();
      if (rRes.ok && Array.isArray(rJson.data)) {
        const labelKey = rf.relationLabelKey || "name";
        nextRelations[rf.name] = rJson.data.map(
          (item: Record<string, unknown>) => ({
            value: String(item.id),
            label: String(item[labelKey] || item.id),
          })
        );
      }
    }

    return { rows: json.data || [], relations: nextRelations };
  }, [config.table, config.fields]);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loadDataFromApi();
      setRows(result.rows);
      if (Object.keys(result.relations).length > 0) {
        setRelations(result.relations);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Network error while loading records."
      );
    } finally {
      setLoading(false);
    }
  }, [loadDataFromApi]);

  useEffect(() => {
    let active = true;
    loadDataFromApi()
      .then((result) => {
        if (!active) return;
        setRows(result.rows);
        if (Object.keys(result.relations).length > 0) {
          setRelations(result.relations);
        }
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Network error while loading records."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadDataFromApi]);

  const openCreate = () => {
    const initial: Record<string, unknown> = {};
    config.fields.forEach((f) => {
      if (f.type === "switch") initial[f.name] = false;
      else if (f.type === "select" && f.options?.length)
        initial[f.name] = f.options[0].value;
      else if (f.type === "json-array") initial[f.name] = [];
      else initial[f.name] = "";
    });
    if (config.hasStatus) initial.status = "draft";
    if (config.hasFeatured) initial.is_featured = false;
    setEditingId(null);
    setFormState(initial);
    setDialogOpen(true);
  };

  const openEdit = (row: Record<string, unknown>) => {
    const copy: Record<string, unknown> = { ...row };
    config.fields.forEach((f) => {
      if (f.type === "datetime" && typeof copy[f.name] === "string") {
        copy[f.name] = String(copy[f.name]).slice(0, 16);
      }
      if (f.type === "date" && typeof copy[f.name] === "string") {
        copy[f.name] = String(copy[f.name]).slice(0, 10);
      }
    });
    setEditingId(String(row.id));
    setFormState(copy);
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      config.fields.forEach((f) => {
        let val = formState[f.name];
        if (f.type === "number") {
          val = val === "" || val === null || val === undefined ? null : Number(val);
        } else if (f.type === "json-array") {
          if (typeof val === "string") {
            val = val
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean);
          }
        } else if (val === "") {
          val = null;
        }
        payload[f.name] = val;
      });

      if (config.hasStatus) {
        payload.status = formState.status || "draft";
        if (payload.status === "published" && !formState.published_at) {
          payload.published_at = new Date().toISOString();
        }
      }
      if (config.hasFeatured) {
        payload.is_featured = Boolean(formState.is_featured);
      }
      if (config.slugSourceField && !editingId) {
        const source = String(formState[config.slugSourceField] || "");
        payload.slug = `${slugify(source) || "item"}-${Date.now().toString().slice(-4)}`;
      }

      const method = editingId ? "PATCH" : "POST";
      const res = await fetch("/api/admin/records", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: config.table,
          id: editingId,
          data: payload,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to save record.");
        setSaving(false);
        return;
      }

      toast.success(
        `${config.singularLabel} ${editingId ? "updated" : "created"} successfully.`
      );
      setDialogOpen(false);
      await fetchRecords();
    } catch {
      toast.error("Unexpected error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const togglePublishStatus = async (row: Record<string, unknown>) => {
    const nextStatus = row.status === "published" ? "draft" : "published";
    try {
      const res = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: config.table,
          id: row.id,
          data: {
            status: nextStatus,
            ...(nextStatus === "published" && !row.published_at
              ? { published_at: new Date().toISOString() }
              : {}),
          },
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        toast.error(j.error || "Failed to update status.");
        return;
      }
      toast.success(
        nextStatus === "published" ? "Published live." : "Moved to draft."
      );
      fetchRecords();
    } catch {
      toast.error("Status update failed.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch("/api/admin/records", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: config.table,
          id: deleteTarget.id,
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        toast.error(j.error || "Delete failed.");
        setDeleting(false);
        return;
      }
      toast.success(`${config.singularLabel} deleted.`);
      setDeleteTarget(null);
      fetchRecords();
    } catch {
      toast.error("Delete failed.");
    } finally {
      setDeleting(false);
    }
  };

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      const primary = String(row[config.primaryField] || "").toLowerCase();
      const searchMatch = !q || primary.includes(q);
      const statusMatch =
        !config.hasStatus ||
        statusFilter === "all" ||
        row.status === statusFilter;
      const catMatch =
        !config.categoryField ||
        categoryFilter === "all" ||
        row[config.categoryField] === categoryFilter;
      return searchMatch && statusMatch && catMatch;
    });
  }, [
    rows,
    search,
    statusFilter,
    categoryFilter,
    config.primaryField,
    config.hasStatus,
    config.categoryField,
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            {config.title}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">{config.subtitle}</p>
        </div>

        <Button
          type="button"
          onClick={openCreate}
          className="bg-[#12372A] hover:bg-[#0D2920] text-white shrink-0"
        >
          <Plus className="size-4 mr-1.5 text-[#C69B5B]" />
          Add {config.singularLabel}
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-[#DFE4DD] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}...`}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {config.categoryField && config.categoryOptions && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-9 rounded-md border border-slate-300 bg-white px-3 text-xs sm:text-sm"
            >
              <option value="all">All Categories</option>
              {config.categoryOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}

          {config.hasStatus && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 rounded-md border border-slate-300 bg-white px-3 text-xs sm:text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading records...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-600">{error}</div>
        ) : filteredRows.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-sm font-medium text-slate-700">
              No {config.title.toLowerCase()} found.
            </p>
            <p className="text-xs text-slate-500">
              Create your first record or adjust your active filters.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>{config.singularLabel}</TableHead>
                {config.categoryField && <TableHead>Category</TableHead>}
                {config.hasStatus && <TableHead>Status</TableHead>}
                {config.hasFeatured && <TableHead>Featured</TableHead>}
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRows.map((row) => (
                <TableRow key={String(row.id)}>
                  <TableCell className="font-medium text-[#12372A] max-w-md truncate">
                    {String(row[config.primaryField] || "")}
                  </TableCell>
                  {config.categoryField && (
                    <TableCell>
                      <Badge variant="outline" className="text-[11px] uppercase">
                        {String(row[config.categoryField] || "-")}
                      </Badge>
                    </TableCell>
                  )}
                  {config.hasStatus && (
                    <TableCell>
                      <Badge
                        className={
                          row.status === "published"
                            ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                            : row.status === "draft"
                            ? "bg-amber-100 text-amber-800 border-amber-200"
                            : "bg-slate-100 text-slate-700"
                        }
                      >
                        {String(row.status)}
                      </Badge>
                    </TableCell>
                  )}
                  {config.hasFeatured && (
                    <TableCell>
                      {row.is_featured ? (
                        <Star className="size-4 text-[#C69B5B] fill-[#C69B5B]" />
                      ) : (
                        <span className="text-xs text-slate-400">â€”</span>
                      )}
                    </TableCell>
                  )}
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setPreviewRow(row)}
                        title="Preview"
                      >
                        <Eye className="size-4 text-slate-600" />
                      </Button>
                      {config.hasStatus && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => togglePublishStatus(row)}
                          title={
                            row.status === "published"
                              ? "Unpublish"
                              : "Publish"
                          }
                        >
                          {row.status === "published" ? (
                            <XCircle className="size-4 text-amber-600" />
                          ) : (
                            <CheckCircle2 className="size-4 text-emerald-600" />
                          )}
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openEdit(row)}
                        title="Edit"
                      >
                        <Edit className="size-4 text-[#12372A]" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setDeleteTarget(row)}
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

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-[#12372A]">
              {editingId ? `Edit ${config.singularLabel}` : `New ${config.singularLabel}`}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {config.fields.map((field) => {
                const colClass = field.halfWidth ? "sm:col-span-1" : "sm:col-span-2";
                const val = formState[field.name];

                if (field.type === "switch") {
                  return (
                    <div
                      key={field.name}
                      className={`${colClass} flex items-center justify-between rounded-md border border-[#DFE4DD] px-3 py-2.5`}
                    >
                      <Label htmlFor={`f-${field.name}`} className="cursor-pointer">
                        {field.label}
                      </Label>
                      <Switch
                        id={`f-${field.name}`}
                        checked={Boolean(val)}
                        onCheckedChange={(checked) =>
                          setFormState((p) => ({ ...p, [field.name]: checked }))
                        }
                      />
                    </div>
                  );
                }

                if (field.type === "image" || field.type === "document") {
                  return (
                    <div key={field.name} className={colClass}>
                      <FileUploadField
                        label={field.label}
                        value={String(val || "")}
                        onChange={(url, fileName) =>
                          setFormState((p) => ({
                            ...p,
                            [field.name]: url,
                            ...(field.name === "attachment_url" && fileName
                              ? { attachment_name: fileName }
                              : {}),
                          }))
                        }
                        bucket={
                          field.type === "image"
                            ? "college-media"
                            : "college-documents"
                        }
                        folder={field.folder || config.table}
                        accept={
                          field.type === "image"
                            ? "image/jpeg,image/png,image/webp,image/svg+xml"
                            : "application/pdf,.doc,.docx"
                        }
                      />
                    </div>
                  );
                }

                if (field.type === "select") {
                  const options = field.relationTable
                    ? relations[field.name] || []
                    : field.options || [];
                  return (
                    <div key={field.name} className={`${colClass} space-y-1.5`}>
                      <Label htmlFor={`f-${field.name}`}>{field.label}</Label>
                      <select
                        id={`f-${field.name}`}
                        value={String(val || "")}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            [field.name]: e.target.value,
                          }))
                        }
                        className="flex h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
                      >
                        {field.relationTable && (
                          <option value="">â€” Select â€”</option>
                        )}
                        {options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === "textarea" || field.type === "json-array") {
                  const textValue =
                    field.type === "json-array" && Array.isArray(val)
                      ? val.join("\n")
                      : String(val || "");
                  return (
                    <div key={field.name} className={`${colClass} space-y-1.5`}>
                      <Label htmlFor={`f-${field.name}`}>{field.label}</Label>
                      <Textarea
                        id={`f-${field.name}`}
                        rows={3}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={textValue}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            [field.name]: e.target.value,
                          }))
                        }
                      />
                    </div>
                  );
                }

                const inputType =
                  field.type === "datetime"
                    ? "datetime-local"
                    : field.type === "date"
                    ? "date"
                    : field.type === "number"
                    ? "number"
                    : "text";

                return (
                  <div key={field.name} className={`${colClass} space-y-1.5`}>
                    <Label htmlFor={`f-${field.name}`}>{field.label}</Label>
                    <Input
                      id={`f-${field.name}`}
                      type={inputType}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={String(val ?? "")}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          [field.name]: e.target.value,
                        }))
                      }
                    />
                  </div>
                );
              })}

              {config.hasStatus && (
                <div className="sm:col-span-1 space-y-1.5">
                  <Label htmlFor="f-status">Publication Status</Label>
                  <select
                    id="f-status"
                    value={String(formState.status || "draft")}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, status: e.target.value }))
                    }
                    className="flex h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              )}

              {config.hasFeatured && (
                <div className="sm:col-span-1 flex items-center justify-between rounded-md border border-[#DFE4DD] px-3 py-2.5 self-end">
                  <Label htmlFor="f-featured" className="cursor-pointer">
                    Featured on Homepage
                  </Label>
                  <Switch
                    id="f-featured"
                    checked={Boolean(formState.is_featured)}
                    onCheckedChange={(checked) =>
                      setFormState((p) => ({ ...p, is_featured: checked }))
                    }
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="bg-[#12372A] hover:bg-[#0D2920] text-white"
              >
                {saving && <Loader2 className="size-4 mr-1.5 animate-spin" />}
                {editingId ? "Save Changes" : `Create ${config.singularLabel}`}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(previewRow)}
        onOpenChange={(o) => !o && setPreviewRow(null)}
      >
        <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto bg-white">
          {previewRow && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-lg text-[#12372A]">
                  Content Preview â€” {String(previewRow[config.primaryField] || "")}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-2 text-xs sm:text-sm">
                {Object.entries(previewRow)
                  .filter(
                    ([k]) =>
                      !["id", "created_at", "updated_at", "created_by"].includes(k)
                  )
                  .map(([key, value]) => (
                    <div
                      key={key}
                      className="border-b border-slate-100 pb-2 flex flex-col gap-0.5"
                    >
                      <span className="font-mono text-[11px] uppercase text-slate-400">
                        {key}
                      </span>
                      <span className="text-[#202B38] break-words">
                        {typeof value === "object" && value !== null
                          ? JSON.stringify(value)
                          : String(value ?? "â€”")}
                      </span>
                    </div>
                  ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
