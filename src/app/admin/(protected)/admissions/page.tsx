"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Eye, Loader2, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { AdmissionEnquiry, AdmissionStatus } from "@/types/database";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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

const STATUS_COLORS: Record<AdmissionStatus, string> = {
  new: "bg-blue-100 text-blue-800 border-blue-200",
  contacted: "bg-amber-100 text-amber-800 border-amber-200",
  in_progress: "bg-purple-100 text-purple-800 border-purple-200",
  closed: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

export default function AdminAdmissionsPage() {
  const [rows, setRows] = useState<AdmissionEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [active, setActive] = useState<AdmissionEnquiry | null>(null);
  const [editStatus, setEditStatus] = useState<AdmissionStatus>("new");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<AdmissionEnquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/records?table=admissions");
      const json = await res.json();
      if (res.ok) setRows(json.data || []);
      else toast.error(json.error || "Failed to load enquiries.");
    } catch {
      toast.error("Network error loading enquiries.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records?table=admissions")
      .then(async (res) => ({ ok: res.ok, json: await res.json() }))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok) setRows(json.data || []);
        else toast.error(json.error || "Failed to load enquiries.");
      })
      .catch(() => {
        if (active) toast.error("Network error loading enquiries.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const statusOk = statusFilter === "all" || r.status === statusFilter;
      const textOk =
        !q ||
        r.student_name.toLowerCase().includes(q) ||
        r.reference_number.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.course_interested.toLowerCase().includes(q);
      return statusOk && textOk;
    });
  }, [rows, search, statusFilter]);

  const exportCsv = () => {
    if (filtered.length === 0) {
      toast.info("No records to export.");
      return;
    }
    const headers = [
      "Reference",
      "Student Name",
      "Email",
      "Phone",
      "Course Interested",
      "Academic Year",
      "Previous Qualification",
      "Percentage/Grade",
      "City",
      "Status",
      "Submitted At",
    ];
    const escape = (val: unknown) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [
      headers.join(","),
      ...filtered.map((r) =>
        [
          r.reference_number,
          r.student_name,
          r.email,
          r.phone,
          r.course_interested,
          r.academic_year,
          r.previous_qualification,
          r.percentage_or_grade,
          r.city,
          r.status,
          r.created_at,
        ]
          .map(escape)
          .join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `svcca-admission-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported.");
  };

  const openDetails = (row: AdmissionEnquiry) => {
    setActive(row);
    setEditStatus(row.status);
    setEditNotes(row.admin_notes || "");
  };

  const saveUpdate = async () => {
    if (!active) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: "admissions",
          id: active.id,
          data: { status: editStatus, admin_notes: editNotes },
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        toast.error(j.error || "Update failed.");
        setSaving(false);
        return;
      }
      toast.success("Enquiry updated.");
      setActive(null);
      loadEnquiries();
    } catch {
      toast.error("Update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch("/api/admin/records", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table: "admissions", id: deleteTarget.id }),
      });
      if (!res.ok) {
        const j = await res.json();
        toast.error(j.error || "Delete failed.");
        setDeleting(false);
        return;
      }
      toast.success("Enquiry deleted.");
      setDeleteTarget(null);
      loadEnquiries();
    } catch {
      toast.error("Delete failed.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            Admission Enquiries
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Track incoming student enquiries, update follow-up status, and export CSV records.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={exportCsv}
          className="bg-white shrink-0"
        >
          <Download className="size-4 mr-1.5 text-[#C69B5B]" />
          Export CSV
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, ref no, phone, or programme..."
            className="pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading admission enquiries...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No admission enquiries found.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>Reference</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Programme</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs text-slate-600">
                    {row.reference_number}
                  </TableCell>
                  <TableCell>
                    <p className="font-medium text-[#12372A]">{row.student_name}</p>
                    <p className="text-xs text-slate-500">{row.email}</p>
                  </TableCell>
                  <TableCell className="text-xs text-slate-700 max-w-xs truncate">
                    {row.course_interested}
                  </TableCell>
                  <TableCell className="text-xs font-mono">{row.phone}</TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[row.status]}>
                      {row.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openDetails(row)}
                      >
                        <Eye className="size-4 text-[#12372A]" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setDeleteTarget(row)}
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

      <Dialog open={Boolean(active)} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="sm:max-w-lg bg-white">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-lg text-[#12372A]">
                  Enquiry {active.reference_number}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-3 rounded-md bg-[#F6F4ED] p-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Student</span>
                    <strong className="text-[#12372A]">{active.student_name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Phone</span>
                    <strong className="font-mono">{active.phone}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Email</span>
                    <strong className="break-all">{active.email}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Academic Year</span>
                    <strong>{active.academic_year}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 block">Programme</span>
                    <strong>{active.course_interested}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 block">Previous Qualification</span>
                    <strong>
                      {active.previous_qualification}{" "}
                      {active.percentage_or_grade ? `(${active.percentage_or_grade})` : ""}
                    </strong>
                  </div>
                  {active.message && (
                    <div className="col-span-2">
                      <span className="text-slate-500 block">Student Note</span>
                      <p className="text-slate-700 mt-0.5">{active.message}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enq_status">Follow-Up Status</Label>
                  <select
                    id="enq_status"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as AdmissionStatus)}
                    className="flex h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="in_progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enq_notes">Internal Office Notes</Label>
                  <Textarea
                    id="enq_notes"
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Record counselling call notes or document verification status..."
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" onClick={() => setActive(null)}>
                    Close
                  </Button>
                  <Button
                    onClick={saveUpdate}
                    disabled={saving}
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    {saving && <Loader2 className="size-4 mr-1.5 animate-spin" />}
                    Update Status
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
