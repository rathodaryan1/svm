"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Building, CheckCircle, FileDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course, Department } from "@/types/database";

interface AcademicsViewProps {
  departments: Department[];
  courses: Course[];
}

export function AcademicsView({ departments, courses }: AcademicsViewProps) {
  const { locale, t } = useLanguage();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const deptMatch =
        selectedDept === "all" || course.department_id === selectedDept;
      const levelMatch =
        selectedLevel === "all" || course.level === selectedLevel;
      return deptMatch && levelMatch;
    });
  }, [courses, selectedDept, selectedLevel]);

  return (
    <div>
      <PageHeader
        title={t.academics.title}
        subtitle={t.academics.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Departments */}
        <section className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
              {t.academics.departmentsHeading}
            </h2>
            <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A9853E]">
                    <Building className="size-4" />
                    <span>{dept.code || "DEPT"}</span>
                  </div>
                  {dept.head_of_department && (
                    <span className="text-xs text-slate-500">
                      HOD: {dept.head_of_department}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#142B4A]">
                  {pickLocalized(locale, dept.name, dept.name_gu)}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {pickLocalized(locale, dept.description, dept.description_gu)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Courses */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
                {t.academics.coursesHeading}
              </h2>
              <div className="h-0.5 w-12 bg-[#C5A15A] mt-2" />
            </div>

            <div className="flex flex-wrap gap-3">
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

              <select
                aria-label="Filter by Level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-[#202B38]"
              >
                <option value="all">{t.academics.levelAll}</option>
                <option value="undergraduate">Undergraduate</option>
                <option value="postgraduate">Postgraduate</option>
                <option value="diploma">Diploma</option>
                <option value="certificate">Certificate</option>
              </select>
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="rounded-lg border border-slate-200 p-8 text-center text-sm text-slate-500">
              {t.academics.noCourses}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge className="bg-[#142B4A] text-white uppercase text-[10px] tracking-wider">
                        {course.level}
                      </Badge>
                      {course.department && (
                        <span className="text-xs font-medium text-[#A9853E]">
                          {pickLocalized(
                            locale,
                            course.department.name,
                            course.department.name_gu
                          )}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#142B4A]">
                      {pickLocalized(locale, course.title, course.title_gu)}
                    </h3>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {pickLocalized(
                        locale,
                        course.description,
                        course.description_gu
                      )}
                    </p>

                    <div className="rounded-md bg-[#F7F8FA] border border-slate-100 p-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex items-start gap-2">
                        <BookOpen className="size-4 text-[#A9853E] shrink-0 mt-0.5" />
                        <span>
                          <strong>{t.common.duration}:</strong>{" "}
                          {pickLocalized(
                            locale,
                            course.duration,
                            course.duration_gu
                          )}
                        </span>
                      </div>
                      {course.eligibility && (
                        <div className="flex items-start gap-2">
                          <CheckCircle className="size-4 text-[#A9853E] shrink-0 mt-0.5" />
                          <span>
                            <strong>{t.common.eligibility}:</strong>{" "}
                            {pickLocalized(
                              locale,
                              course.eligibility,
                              course.eligibility_gu
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {course.syllabus_url ? (
                      <a
                        href={course.syllabus_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:underline"
                      >
                        <FileDown className="size-4 text-[#A9853E]" />
                        Syllabus PDF
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Syllabus updates in Student Corner
                      </span>
                    )}

                    <Button
                      asChild
                      size="sm"
                      className="bg-[#142B4A] hover:bg-[#1C3B66] text-white"
                    >
                      <Link href="/admissions#enquiry-form">
                        {t.nav.admissionEnquiry}
                        <ArrowRight className="size-3.5 ml-1.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Academic Resources CTA */}
        <section className="rounded-lg border border-slate-200 bg-[#142B4A] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="font-serif text-xl font-bold">
              {t.academics.resourcesCtaTitle}
            </h3>
            <p className="text-sm text-slate-200">
              {t.academics.resourcesCtaDesc}
            </p>
          </div>
          <Button
            asChild
            className="bg-[#C5A15A] hover:bg-[#A9853E] text-[#142B4A] font-semibold shrink-0"
          >
            <Link href="/student-corner">{t.academics.visitStudentCorner}</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
