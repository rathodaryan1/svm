"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import {
  admissionEnquirySchema,
  type AdmissionEnquiryInput,
} from "@/lib/validations/forms";
import { useLanguage } from "@/components/providers/language-provider";
import { pickLocalized } from "@/lib/i18n/dictionaries";
import type { Course } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface AdmissionEnquiryFormProps {
  courses: Course[];
  defaultAcademicYear?: string;
}

export function AdmissionEnquiryForm({
  courses,
  defaultAcademicYear = "2026-27",
}: AdmissionEnquiryFormProps) {
  const { locale } = useLanguage();
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionEnquiryInput>({
    resolver: zodResolver(admissionEnquirySchema),
    defaultValues: {
      student_name: "",
      email: "",
      phone: "",
      course_id: "",
      course_interested: courses[0]?.title ?? "",
      academic_year: defaultAcademicYear,
      previous_qualification: "",
      percentage_or_grade: "",
      city: "",
      message: "",
      website_hp: "",
    },
  });

  const onSubmit = async (values: AdmissionEnquiryInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = await response.json();
      if (!response.ok) {
        const msg =
          payload.error || "Unable to submit admission enquiry. Please try again.";
        setServerError(msg);
        toast.error(msg);
        return;
      }

      setSubmittedRef(payload.reference_number);
      toast.success(
        locale === "gu"
          ? "તમારી પ્રવેશ પૂછપરછ સફળતાપૂર્વક નોંધાઈ ગઈ છે."
          : "Admission enquiry submitted successfully."
      );
      reset();
    } catch {
      const msg = "Network error while submitting enquiry. Please try again.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-lg border border-[#12372A]/25 bg-[#E7EDE7] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="size-7 text-[#12372A] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-heading text-xl font-bold text-[#12372A]">
              {locale === "gu"
                ? "પ્રવેશ પૂછપરછ સફળતાપૂર્વક નોંધાઈ ગઈ છે"
                : "Admission Enquiry Registered"}
            </h3>
            <p className="text-sm text-[#202B38]">
              {locale === "gu"
                ? "તમારી વિગતો અમારા પ્રવેશ વિભાગ સુધી પહોંચી ગઈ છે. સત્તાવાર પ્રવેશ પ્રક્રિયા અને દસ્તાવેજ ચકાસણી માટે કોલેજ કાર્યાલય આપનો સંપર્ક કરશે."
                : "Thank you for your enquiry. Our admissions office will review your submission and reach out with verified counselling and document verification dates."}
            </p>
          </div>
        </div>

        <div className="rounded-md border border-[#12372A]/20 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[#70766F]">
            {locale === "gu" ? "સંદર્ભ નંબર" : "Reference Number"}
          </span>
          <span className="font-mono text-base font-bold text-[#12372A]">
            {submittedRef}
          </span>
        </div>

        <p className="text-xs text-slate-600">
          {locale === "gu"
            ? "નોંધ: આ પૂછપરછ ફોર્મ ભરવાથી પ્રવેશ નિશ્ચિત થતો નથી. સત્તાવાર પ્રવેશ મેરિટ અને દસ્તાવેજ ચકાસણીને આધીન રહેશે."
            : "Disclaimer: Submission of this enquiry does not constitute confirmed admission. Final admission is subject to eligibility verification and institutional/university norms."}
        </p>

        <Button
          type="button"
          variant="outline"
          onClick={() => setSubmittedRef(null)}
        >
          {locale === "gu"
            ? "બીજી પૂછપરછ સબમિટ કરો"
            : "Submit Another Enquiry"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field for automated spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Website</label>
        <input
          id="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website_hp")}
        />
      </div>

      {serverError && (
        <Alert variant="destructive">
          <AlertTitle>Submission Failed</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="student_name">
            {locale === "gu" ? "વિદ્યાર્થીનું પૂરું નામ *" : "Student Full Name *"}
          </Label>
          <Input
            id="student_name"
            placeholder="e.g. Aarav Patel"
            {...register("student_name")}
            aria-invalid={!!errors.student_name}
          />
          {errors.student_name && (
            <p className="text-xs text-red-600">{errors.student_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">
            {locale === "gu" ? "ઈમેલ સરનામું *" : "Email Address *"}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="student@example.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="phone">
            {locale === "gu" ? "મોબાઇલ નંબર *" : "Mobile Number *"}
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="academic_year">
            {locale === "gu" ? "શૈક્ષણિક વર્ષ *" : "Academic Year *"}
          </Label>
          <Input
            id="academic_year"
            placeholder="2026-27"
            {...register("academic_year")}
            aria-invalid={!!errors.academic_year}
          />
          {errors.academic_year && (
            <p className="text-xs text-red-600">{errors.academic_year.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="course_select">
            {locale === "gu" ? "રસ ધરાવતો અભ્યાસક્રમ *" : "Programme Interested In *"}
          </Label>
          <select
            id="course_select"
            className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B4A]"
            onChange={(e) => {
              const selected = courses.find((c) => c.id === e.target.value);
              if (selected) {
                setValue("course_id", selected.id);
                setValue("course_interested", selected.title, {
                  shouldValidate: true,
                });
              } else {
                setValue("course_id", "");
                setValue("course_interested", e.target.value, {
                  shouldValidate: true,
                });
              }
            }}
            defaultValue={courses[0]?.id ?? ""}
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {pickLocalized(locale, course.title, course.title_gu)}
              </option>
            ))}
            <option value="Other / General Enquiry">
              {locale === "gu"
                ? "અન્ય / સામાન્ય માર્ગદર્શન"
                : "Other / General Enquiry"}
            </option>
          </select>
          <input type="hidden" {...register("course_interested")} />
          {errors.course_interested && (
            <p className="text-xs text-red-600">
              {errors.course_interested.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="previous_qualification">
            {locale === "gu"
              ? "પાછલી શૈક્ષણિક લાયકાત *"
              : "Previous Qualification *"}
          </Label>
          <Input
            id="previous_qualification"
            placeholder="e.g. 12th HSC Commerce (GSEB)"
            {...register("previous_qualification")}
            aria-invalid={!!errors.previous_qualification}
          />
          {errors.previous_qualification && (
            <p className="text-xs text-red-600">
              {errors.previous_qualification.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="percentage_or_grade">
            {locale === "gu"
              ? "ટકાવારી / ગ્રેડ (વૈકલ્પિક)"
              : "Percentage / Grade (Optional)"}
          </Label>
          <Input
            id="percentage_or_grade"
            placeholder="e.g. 74%"
            {...register("percentage_or_grade")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="city">
            {locale === "gu" ? "શહેર / તાલુકો (વૈકલ્પિક)" : "City / Taluka (Optional)"}
          </Label>
          <Input
            id="city"
            placeholder="e.g. Palitana"
            {...register("city")}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">
          {locale === "gu" ? "વધારાની પૂછપરછ (વૈકલ્પિક)" : "Message / Questions (Optional)"}
        </Label>
        <Textarea
          id="message"
          rows={3}
          placeholder={
            locale === "gu"
              ? "અભ્યાસક્રમ અથવા પ્રવેશ સંબંધિત કોઈ પ્રશ્ન હોય તો લખો..."
              : "Share any questions regarding programme subjects, timings, or documents..."
          }
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto bg-[#12372A] hover:bg-[#0D2920] text-[#F6F4ED] h-10 px-6"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 mr-2 animate-spin" />
            {locale === "gu" ? "સબમિટ થઈ રહ્યું છે..." : "Submitting..."}
          </>
        ) : (
          <>
            <Send className="size-4 mr-2 text-[#C69B5B]" />
            {locale === "gu" ? "પ્રવેશ પૂછપરછ મોકલો" : "Submit Admission Enquiry"}
          </>
        )}
      </Button>
    </form>
  );
}
