"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, Loader2, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { ContactMessage, ContactMessageStatus } from "@/types/database";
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

export default function AdminMessagesPage() {
  const [rows, setRows] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [active, setActive] = useState<ContactMessage | null>(null);
  const [editStatus, setEditStatus] = useState<ContactMessageStatus>("read");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/records?table=contact_messages");
      const json = await res.json();
      if (res.ok) setRows(json.data || []);
      else toast.error(json.error || "Failed to load messages.");
    } catch {
      toast.error("Network error.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records?table=contact_messages")
      .then(async (res) => ({ ok: res.ok, json: await res.json() }))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok) setRows(json.data || []);
        else toast.error(json.error || "Failed to load messages.");
      })
      .catch(() => {
        if (active) toast.error("Network error.");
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
        r.full_name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q);
      return statusOk && textOk;
    });
  }, [rows, search, statusFilter]);

  const openMsg = (row: ContactMessage) => {
    setActive(row);
    setEditStatus(row.status === "unread" ? "read" : row.status);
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
          table: "contact_messages",
          id: active.id,
          data: { status: editStatus, admin_notes: editNotes },
        }),
      });
      if (!res.ok) {
        toast.error("Update failed.");
        setSaving(false);
        return;
      }
      toast.success("Message updated.");
      setActive(null);
      loadMessages();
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
        body: JSON.stringify({
          table: "contact_messages",
          id: deleteTarget.id,
        }),
      });
      if (!res.ok) {
        toast.error("Delete failed.");
        setDeleting(false);
        return;
      }
      toast.success("Message deleted.");
      setDeleteTarget(null);
      loadMessages();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#12372A]">
          Contact Messages
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Review and respond to private contact form submissions from visitors.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sender or subject..."
            className="pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading messages...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No contact messages found.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>Sender</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Received</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <p className="font-medium text-[#12372A]">{row.full_name}</p>
                    <p className="text-xs text-slate-500">{row.email}</p>
                  </TableCell>
                  <TableCell className="text-sm max-w-xs truncate">
                    {row.subject}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[11px] uppercase">
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {new Date(row.created_at).toLocaleDateString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openMsg(row)}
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
                  {active.subject}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div className="rounded-md bg-[#F6F4ED] p-4 space-y-2 text-xs">
                  <p>
                    <strong>From:</strong> {active.full_name} ({active.email})
                  </p>
                  {active.phone && (
                    <p>
                      <strong>Phone:</strong> {active.phone}
                    </p>
                  )}
                  <p className="text-sm text-[#202B38] pt-2 border-t border-[#DFE4DD] whitespace-pre-line">
                    {active.message}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="msg_status">Status</Label>
                  <select
                    id="msg_status"
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as ContactMessageStatus)
                    }
                    className="flex h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
                  >
                    <option value="unread">Unread</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="msg_notes">Internal Notes</Label>
                  <Textarea
                    id="msg_notes"
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setActive(null)}>
                    Close
                  </Button>
                  <Button
                    onClick={saveUpdate}
                    disabled={saving}
                    className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                  >
                    Save Status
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
