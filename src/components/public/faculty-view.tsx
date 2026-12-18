"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Briefcase, GraduationCap, Mail, Search } from "lucide-react";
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
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.facultyEyebrow}
        title={t.faculty.title}
        subtitle={t.faculty.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative max-w-sm w-full">
            <Search className="size-4 text-[#70766F] absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="pl-9 bg-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                selectedDept === "all"
                  ? "bg-[#12372A] text-white"
                  : "bg-white border border-[#DFE4DD] text-[#252A26] hover:bg-[#E7EDE7]"
              }`}
            >
              {t.faculty.allDepartments}
            </button>
            {departments.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDept(d.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedDept === d.id
                    ? "bg-[#12372A] text-white"
                    : "bg-white border border-[#DFE4DD] text-[#252A26] hover:bg-[#E7EDE7]"
                }`}
              >
                {pickLocalized(locale, d.name, d.name_gu)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#DFE4DD] bg-white p-10 text-center text-sm text-[#70766F]">
            {t.common.noRecords}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveMember(member)}
                className="text-left rounded-xl border border-[#DFE4DD] bg-white overflow-hidden hover:border-[#12372A]/45 transition-colors flex flex-col cursor-pointer"
              >
                <div className="relative h-60 w-full bg-[#E7EDE7] border-b border-[#DFE4DD]">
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
                      className="text-[10px] uppercase tracking-wider bg-[#E7EDE7] text-[#12372A]"
                    >
                      {pickLocalized(
                        locale,
                        member.department.name,
                        member.department.name_gu
                      )}
                    </Badge>
                  )}
                  <h2 className="font-heading text-lg font-bold text-[#12372A]">
                    {pickLocalized(
                      locale,
                      member.full_name,
                      member.full_name_gu
                    )}
                  </h2>
                  <p className="text-sm font-medium text-[#252A26]/85">
                    {pickLocalized(
                      locale,
                      member.designation,
                      member.designation_gu
                    )}
                  </p>
                  {member.qualification && (
                    <p className="text-xs text-[#70766F] flex items-center gap-1.5 pt-1">
                      <GraduationCap className="size-3.5 text-[#C69B5B]" />
                      {member.qualification}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(activeMember)}
        onOpenChange={(open) => !open && setActiveMember(null)}
      >
        <DialogContent className="sm:max-w-lg bg-white">
          {activeMember && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-xl text-[#12372A]">
                  {pickLocalized(
                    locale,
                    activeMember.full_name,
                    activeMember.full_name_gu
                  )}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="relative h-24 w-24 rounded-md overflow-hidden border border-[#DFE4DD] bg-[#E7EDE7] shrink-0">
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
                    <p className="font-semibold text-[#12372A]">
                      {pickLocalized(
                        locale,
                        activeMember.designation,
                        activeMember.designation_gu
                      )}
                    </p>
                    {activeMember.department && (
                      <p className="text-xs text-[#C69B5B] font-semibold">
                        {pickLocalized(
                          locale,
                          activeMember.department.name,
                          activeMember.department.name_gu
                        )}
                      </p>
                    )}
                    {activeMember.qualification && (
                      <p className="text-xs text-[#70766F] pt-1">
                        <strong>{t.faculty.qualification}:</strong>{" "}
                        {activeMember.qualification}
                      </p>
                    )}
                    {activeMember.specialization && (
                      <p className="text-xs text-[#70766F]">
                        <strong>{t.faculty.specialization}:</strong>{" "}
                        {activeMember.specialization}
                      </p>
                    )}
                    {activeMember.experience_years !== null && (
                      <p className="text-xs text-[#70766F] flex items-center gap-1">
                        <Briefcase className="size-3 text-[#C69B5B]" />
                        <strong>{t.faculty.experience}:</strong>{" "}
                        {activeMember.experience_years} yrs
                      </p>
                    )}
                  </div>
                </div>

                {activeMember.bio && (
                  <p className="text-sm text-[#252A26]/85 leading-relaxed border-t border-[#DFE4DD] pt-3">
                    {pickLocalized(locale, activeMember.bio, activeMember.bio_gu)}
                  </p>
                )}

                {activeMember.email && (
                  <div className="flex items-center gap-2 text-xs text-[#12372A] bg-[#F6F4ED] rounded px-3 py-2">
                    <Mail className="size-3.5 text-[#C69B5B]" />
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
