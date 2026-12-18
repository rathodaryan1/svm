"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Mail, Search, GraduationCap, Briefcase } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Department, Faculty } from "@/types/database";

interface FacultyViewProps {
  faculty: Faculty[];
  departments: Department[];
}

export function FacultyView({ faculty, departments }: FacultyViewProps) {
  const { locale, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [activeMember, setActiveMember] = useState<Faculty | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faculty.filter((member) => {
      const deptMatch =
        selectedDept === "all" || member.department_id === selectedDept;
      const textMatch =
        !q ||
        member.full_name.toLowerCase().includes(q) ||
        (member.full_name_gu || "").toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q) ||
        (member.specialization || "").toLowerCase().includes(q);
      return deptMatch && textMatch;
    });
  }, [faculty, search, selectedDept]);

  return (
    <div>
      <PageHeader
        title={t.faculty.title}
        subtitle={t.faculty.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative max-w-sm w-full">
            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="pl-9 bg-white"
            />
          </div>

          <select
            aria-label="Filter by Department"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-[#202B38]"
          >
            <option value="all">{t.faculty.allDepartments}</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {pickLocalized(locale, d.name, d.name_gu)}
              </option>
            ))}
          </select>
        </div>

        {/* Faculty Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-slate-200 p-10 text-center text-sm text-slate-500">
            {t.common.noRecords}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveMember(member)}
                className="text-left rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-[#142B4A]/50 transition-colors flex flex-col cursor-pointer"
              >
                <div className="relative h-60 w-full bg-[#F7F8FA] border-b border-slate-100">
                  <Image
                    src={member.photo_url || "/images/faculty-placeholder.svg"}
                    alt={pickLocalized(
                      locale,
                      member.full_name,
                      member.full_name_gu
                    )}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1">
                  {member.department && (
                    <Badge
                      variant="secondary"
                      className="text-[10px] uppercase tracking-wider bg-[#F7F8FA] text-[#A9853E] border border-[#C5A15A]/30"
                    >
                      {pickLocalized(
                        locale,
                        member.department.name,
                        member.department.name_gu
                      )}
                    </Badge>
                  )}
                  <h2 className="font-serif text-lg font-bold text-[#142B4A]">
                    {pickLocalized(
                      locale,
                      member.full_name,
                      member.full_name_gu
                    )}
                  </h2>
                  <p className="text-sm font-medium text-slate-700">
                    {pickLocalized(
                      locale,
                      member.designation,
                      member.designation_gu
                    )}
                  </p>
                  {member.qualification && (
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-1">
                      <GraduationCap className="size-3.5 text-[#A9853E]" />
                      {member.qualification}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Faculty Profile Modal */}
      <Dialog
        open={Boolean(activeMember)}
        onOpenChange={(open) => !open && setActiveMember(null)}
      >
        <DialogContent className="sm:max-w-lg bg-white">
          {activeMember && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-xl text-[#142B4A]">
                  {pickLocalized(
                    locale,
                    activeMember.full_name,
                    activeMember.full_name_gu
                  )}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="relative h-24 w-24 rounded-md overflow-hidden border border-slate-200 bg-[#F7F8FA] shrink-0">
                    <Image
                      src={
                        activeMember.photo_url ||
                        "/images/faculty-placeholder.svg"
                      }
                      alt={activeMember.full_name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-[#142B4A]">
                      {pickLocalized(
                        locale,
                        activeMember.designation,
                        activeMember.designation_gu
                      )}
                    </p>
                    {activeMember.department && (
                      <p className="text-xs text-[#A9853E] font-medium">
                        {pickLocalized(
                          locale,
                          activeMember.department.name,
                          activeMember.department.name_gu
                        )}
                      </p>
                    )}
                    {activeMember.qualification && (
                      <p className="text-xs text-slate-600 pt-1">
                        <strong>{t.faculty.qualification}:</strong>{" "}
                        {activeMember.qualification}
                      </p>
                    )}
                    {activeMember.specialization && (
                      <p className="text-xs text-slate-600">
                        <strong>{t.faculty.specialization}:</strong>{" "}
                        {activeMember.specialization}
                      </p>
                    )}
                    {activeMember.experience_years !== null && (
                      <p className="text-xs text-slate-600 flex items-center gap-1">
                        <Briefcase className="size-3 text-[#A9853E]" />
                        <strong>{t.faculty.experience}:</strong>{" "}
                        {activeMember.experience_years} yrs
                      </p>
                    )}
                  </div>
                </div>

                {activeMember.bio && (
                  <p className="text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3">
                    {pickLocalized(locale, activeMember.bio, activeMember.bio_gu)}
                  </p>
                )}

                {activeMember.email && (
                  <div className="flex items-center gap-2 text-xs text-slate-600 bg-[#F7F8FA] rounded px-3 py-2">
                    <Mail className="size-3.5 text-[#A9853E]" />
                    <span>{activeMember.email}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
