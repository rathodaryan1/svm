"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Building, CheckCircle, FileDown } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import { PageHeader } from "@/components/layout/page-header";
import {
  CardHoverItem,
  useCardHoverState,
} from "@/components/effects/card-hover-grid";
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
  const { hoveredId, setHoveredId } = useCardHoverState();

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
    <div className="bg-[#F6F4ED]">
      <PageHeader
        eyebrow={t.home.academicsEyebrow}
        title={t.academics.title}
        subtitle={t.academics.subtitle}
        homeLabel={t.nav.home}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Departments Strip */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                {t.academics.departmentsHeading}
              </h2>
              <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
            </div>
            <Button asChild variant="outline" className="bg-white shrink-0">
              <Link href="/departments">
                {t.nav.departments}
                <ArrowRight className="size-4 ml-1.5" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href="/departments"
                className="rounded-xl border border-[#DFE4DD] bg-[#E7EDE7] p-6 space-y-3 hover:border-[#12372A]/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#12372A]">
                    <Building className="size-4 text-[#C69B5B]" />
                    <span>{dept.code || "DEPT"}</span>
                  </div>
                  {dept.head_of_department && (
                    <span className="text-xs text-[#70766F]">
                      HOD: {dept.head_of_department}
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#12372A]">
                  {pickLocalized(locale, dept.name, dept.name_gu)}
                </h3>
                <p className="text-sm text-[#252A26]/80 leading-relaxed">
                  {pickLocalized(locale, dept.description, dept.description_gu)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Programmes */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#12372A]">
                {t.academics.coursesHeading}
              </h2>
              <div className="h-0.5 w-12 bg-[#C69B5B] mt-2" />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                aria-label="Filter by Department"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="h-9 rounded-md border border-[#CBD3CA] bg-white px-3 text-sm text-[#252A26]"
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
                className="h-9 rounded-md border border-[#CBD3CA] bg-white px-3 text-sm text-[#252A26]"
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
            <div className="rounded-xl border border-[#DFE4DD] bg-white p-8 text-center text-sm text-[#70766F]">
              {t.academics.noCourses}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <CardHoverItem
                  key={course.id}
                  id={course.id}
                  hoveredId={hoveredId}
                  onHover={setHoveredId}
                  layoutGroup="academics-courses"
                  className="p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge className="bg-[#12372A] text-white uppercase text-[10px] tracking-wider">
                        {course.level}
                      </Badge>
                      {course.department && (
                        <span className="text-xs font-semibold text-[#C69B5B]">
                          {pickLocalized(
                            locale,
                            course.department.name,
                            course.department.name_gu
                          )}
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#12372A]">
                      {pickLocalized(locale, course.title, course.title_gu)}
                    </h3>

                    <p className="text-sm text-[#70766F] leading-relaxed">
                      {pickLocalized(
                        locale,
                        course.description,
                        course.description_gu
                      )}
                    </p>

                    <div className="rounded-lg bg-[#F6F4ED] border border-[#DFE4DD] p-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex items-start gap-2">
                        <BookOpen className="size-4 text-[#C69B5B] shrink-0 mt-0.5" />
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
                          <CheckCircle className="size-4 text-[#C69B5B] shrink-0 mt-0.5" />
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

                  <div className="pt-4 border-t border-[#DFE4DD] flex flex-wrap items-center justify-between gap-3">
                    {course.syllabus_url ? (
                      <a
                        href={course.syllabus_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] hover:underline"
                      >
                        <FileDown className="size-4 text-[#C69B5B]" />
                        Syllabus PDF
                      </a>
                    ) : (
                      <span className="text-xs text-[#70766F]">
                        Syllabus updates in Student Corner
                      </span>
                    )}

                    <Button
                      asChild
                      size="sm"
                      className="bg-[#12372A] hover:bg-[#0D2920] text-white"
                    >
                      <Link href="/admissions#enquiry-form">
                        {t.nav.admissionEnquiry}
                        <ArrowRight className="size-3.5 ml-1.5 text-[#C69B5B]" />
                      </Link>
                    </Button>
                  </div>
                </CardHoverItem>
              ))}
            </div>
          )}
        </section>

        {/* Academic Resources Banner */}
        <section className="rounded-xl border border-[#C69B5B]/35 bg-[#12372A] text-[#F6F4ED] p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="font-heading text-xl font-bold">
              {t.academics.resourcesCtaTitle}
            </h3>
            <p className="text-sm text-[#E7EDE7]/85">
              {t.academics.resourcesCtaDesc}
            </p>
          </div>
          <Button
            asChild
            className="bg-[#C69B5B] hover:bg-[#b58a4b] text-[#0D2920] font-semibold shrink-0"
          >
            <Link href="/student-corner">{t.academics.visitStudentCorner}</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
