"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2, Plus, Shield } from "lucide-react";
import { toast } from "sonner";
import type { Profile, Role } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role_id: "",
    designation: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, rRes] = await Promise.all([
        fetch("/api/admin/records?table=profiles"),
        fetch("/api/admin/records?table=roles"),
      ]);
      const [pJson, rJson] = await Promise.all([pRes.json(), rRes.json()]);
      if (pRes.ok) setProfiles(pJson.data || []);
      if (rRes.ok) {
        setRoles(rJson.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/records?table=profiles").then(async (r) => ({
        ok: r.ok,
        json: await r.json(),
      })),
      fetch("/api/admin/records?table=roles").then(async (r) => ({
        ok: r.ok,
        json: await r.json(),
      })),
    ])
      .then(([pRes, rRes]) => {
        if (!active) return;
        if (pRes.ok) setProfiles(pRes.json.data || []);
        if (rRes.ok) {
          setRoles(rRes.json.data || []);
          if (rRes.json.data?.[0]?.id) {
            setForm((prev) => ({
              ...prev,
              role_id: prev.role_id || rRes.json.data[0].id,
            }));
          }
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Could not create user.");
        return;
      }
      toast.success("Administrator account provisioned.");
      setDialogOpen(false);
      setForm({
        full_name: "",
        email: "",
        password: "",
        role_id: roles[0]?.id || "",
        designation: "",
      });
      loadData();
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (profile: Profile) => {
    const res = await fetch("/api/admin/records", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: "profiles",
        id: profile.id,
        data: { is_active: !profile.is_active },
      }),
    });
    if (!res.ok) {
      const j = await res.json();
      toast.error(j.error || "Only Super Admins can change user status.");
      return;
    }
    toast.success("Account status updated.");
    loadData();
  };

  const changeRole = async (profileId: string, roleId: string) => {
    const res = await fetch("/api/admin/records", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: "profiles",
        id: profileId,
        data: { role_id: roleId },
      }),
    });
    if (!res.ok) {
      const j = await res.json();
      toast.error(j.error || "Only Super Admins can change roles.");
      return;
    }
    toast.success("Role updated.");
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#12372A]">
            User &amp; Role Management
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage authorized college administrators and role-based permissions.
          </p>
        </div>

        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-[#12372A] hover:bg-[#0D2920] text-white shrink-0"
        >
          <Plus className="size-4 mr-1.5 text-[#C69B5B]" />
          Provision Admin User
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-[#DFE4DD] overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading administrator roster...
          </div>
        ) : profiles.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No administrator profiles found.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F6F4ED]">
                <TableHead>Name &amp; Email</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <p className="font-medium text-[#12372A]">{p.full_name}</p>
                    <p className="text-xs text-slate-500">{p.email}</p>
                  </TableCell>
                  <TableCell className="text-xs text-slate-600">
                    {p.designation || "â€”"}
                  </TableCell>
                  <TableCell>
                    <select
                      value={p.role_id || ""}
                      onChange={(e) => changeRole(p.id, e.target.value)}
                      className="h-8 rounded border border-slate-300 bg-white px-2 text-xs"
                    >
                      {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.display_name}
                        </option>
                      ))}
                    </select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={p.is_active}
                        onCheckedChange={() => toggleActive(p)}
                      />
                      <Badge
                        variant="outline"
                        className="text-[10px] uppercase"
                      >
                        {p.is_active ? "Active" : "Disabled"}
                      </Badge>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg text-[#12372A] flex items-center gap-2">
              <Shield className="size-4 text-[#C69B5B]" />
              Provision Administrator Account
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Official Email</Label>
              <Input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Temporary Password (min 10 chars)</Label>
              <Input
                type="password"
                required
                minLength={10}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <select
                value={form.role_id}
                onChange={(e) => setForm({ ...form, role_id: e.target.value })}
                className="flex h-9 w-full rounded-md border border-input bg-white px-3 text-sm"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.display_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Designation (Optional)</Label>
              <Input
                value={form.designation}
                onChange={(e) =>
                  setForm({ ...form, designation: e.target.value })
                }
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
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
                Create Account
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
