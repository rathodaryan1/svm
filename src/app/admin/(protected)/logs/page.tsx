"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Loader2, Search } from "lucide-react";
import type { ActivityLog } from "@/types/database";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/records?table=activity_logs");
        const json = await res.json();
        if (res.ok) setLogs(json.data || []);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return logs;
    return logs.filter(
      (l) =>
        l.summary.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.entity_type.toLowerCase().includes(q) ||
        (l.actor_email || "").toLowerCase().includes(q)
    );
  }, [logs, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#12372A]">
          Activity Logs
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Immutable audit trail of administrative changes, uploads, and user actions.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] p-4">
        <div className="relative max-w-sm">
          <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter logs by actor, module, or action..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading activity logs...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No activity logs recorded yet.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>Action</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-[10px]">
                      {log.action}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-slate-600">
                    {log.entity_type}
                  </TableCell>
                  <TableCell className="text-sm text-[#12372A]">
                    {log.summary}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600">
                    {log.actor_email || "System"}
                  </TableCell>
                  <TableCell className="text-xs text-slate-500 whitespace-nowrap">
                    {new Date(log.created_at).toLocaleString("en-IN")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
