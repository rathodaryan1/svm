"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Building, Mail, Users } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Course, Department, Faculty } from "@/types/database";

interface DepartmentsViewProps {
  departments: Department[];
  courses: Course[];
  faculty: Faculty[];
}

export function DepartmentsView({
  departments,
  courses,
  faculty,
}: DepartmentsViewProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.nav.academics}
        title={t.departmentsPage.title}
        subtitle={t.departmentsPage.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {departments.length === 0 ? (
          <div className="rounded-xl border border-[#DFE4DD] bg-white p-10 text-center text-sm text-[#70766F]">
            {t.common.noRecords}
          </div>
        ) : (
          departments.map((dept) => {
            const deptCourses = courses.filter(
              (c) => c.department_id === dept.id
            );
            const deptFaculty = faculty.filter(
              (f) => f.department_id === dept.id
            );

            return (
              <article
                key={dept.id}
                className="rounded-xl border border-[#DFE4DD] bg-white overflow-hidden shadow-2xs"
              >
                <div className="bg-[#12372A] text-[#F6F4ED] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C69B5B]/30">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-[#C69B5B] text-[#0D2920] font-mono text-xs">
                        {dept.code || "DEPT"}
                      </Badge>
                      {dept.head_of_department && (
                        <span className="text-xs text-[#E7EDE7]">
                          HOD: {dept.head_of_department}
                        </span>
                      )}
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-[#F6F4ED] flex items-center gap-2">
                      <Building className="size-5 text-[#C69B5B]" />
                      {pickLocalized(locale, dept.name, dept.name_gu)}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs">
                    <div className="rounded-md bg-[#0D2920] border border-[#C69B5B]/25 px-3.5 py-2">
                      <span className="block text-[#C69B5B] font-mono font-bold text-base">
                        {deptCourses.length}
                      </span>
                      <span className="text-[#E7EDE7]/80">
                        {t.departmentsPage.programmesCount}
                      </span>
                    </div>
                    <div className="rounded-md bg-[#0D2920] border border-[#C69B5B]/25 px-3.5 py-2">
                      <span className="block text-[#C69B5B] font-mono font-bold text-base">
                        {deptFaculty.length}
                      </span>
                      <span className="text-[#E7EDE7]/80">
                        {t.departmentsPage.facultyCount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-sm sm:text-base text-[#252A26]/85 leading-relaxed">
                      {pickLocalized(
                        locale,
                        dept.description,
                        dept.description_gu
                      )}
                    </p>
                    {dept.email && (
                      <p className="text-xs text-[#70766F] inline-flex items-center gap-1.5">
                        <Mail className="size-3.5 text-[#C69B5B]" />
                        {dept.email}
                      </p>
                    )}
                    <div>
                      <Button
                        asChild
                        size="sm"
                        className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                      >
                        <Link href="/academics">
                          {t.departmentsPage.viewProgrammes}
                          <ArrowRight className="size-3.5 ml-1.5 text-[#C69B5B]" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-lg bg-[#F6F4ED] border border-[#DFE4DD] p-4 space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#12372A] flex items-center gap-1.5">
                        <BookOpen className="size-3.5 text-[#C69B5B]" />
                        {t.academics.coursesHeading}
                      </h3>
                      {deptCourses.length === 0 ? (
                        <p className="text-xs text-[#70766F]">
                          {t.common.noRecords}
                        </p>
                      ) : (
                        <ul className="space-y-2 text-xs">
                          {deptCourses.map((c) => (
                            <li
                              key={c.id}
                              className="bg-white rounded px-3 py-2 border border-[#DFE4DD] font-medium text-[#12372A]"
                            >
                              {pickLocalized(locale, c.title, c.title_gu)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-lg bg-[#F6F4ED] border border-[#DFE4DD] p-4 space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#12372A] flex items-center gap-1.5">
                        <Users className="size-3.5 text-[#C69B5B]" />
                        {t.nav.faculty}
                      </h3>
                      {deptFaculty.length === 0 ? (
                        <p className="text-xs text-[#70766F]">
                          {t.common.noRecords}
                        </p>
                      ) : (
                        <ul className="space-y-2 text-xs">
                          {deptFaculty.map((f) => (
                            <li
                              key={f.id}
                              className="bg-white rounded px-3 py-2 border border-[#DFE4DD]"
                            >
                              <p className="font-semibold text-[#12372A]">
                                {pickLocalized(
                                  locale,
                                  f.full_name,
                                  f.full_name_gu
                                )}
                              </p>
                              <p className="text-[#70766F]">
                                {pickLocalized(
                                  locale,
                                  f.designation,
                                  f.designation_gu
                                )}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
