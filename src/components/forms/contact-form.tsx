"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import {
  contactMessageSchema,
  type ContactMessageInput,
} from "@/lib/validations/forms";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ContactForm() {
  const { locale } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      website_hp: "",
    },
  });

  const onSubmit = async (values: ContactMessageInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = await response.json();
      if (!response.ok) {
        const msg = payload.error || "Unable to send message.";
        setServerError(msg);
        toast.error(msg);
        return;
      }

      setSubmitted(true);
      toast.success(
        locale === "gu"
          ? "તમારો સંદેશ સફળતાપૂર્વક મોકલાયો છે."
          : "Your message has been sent to the college office."
      );
      reset();
    } catch {
      const msg = "Network error while sending message.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-[#12372A]/25 bg-[#E7EDE7] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="size-6 text-[#12372A] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-lg font-bold text-[#12372A]">
              {locale === "gu" ? "સંદેશ પ્રાપ્ત થયો છે" : "Message Received"}
            </h3>
            <p className="text-sm text-slate-700 mt-1">
              {locale === "gu"
                ? "સંપર્ક કરવા બદલ આભાર. કોલેજ કાર્યાલય ટૂંક સમયમાં આપને જવાબ આપશે."
                : "Thank you for contacting Swami Vivekanand College of Commerce and Arts, Palitana. Our office will respond during working hours."}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          {locale === "gu" ? "બીજો સંદેશ મોકલો" : "Send Another Message"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact_website_hp">Website</label>
        <input
          id="contact_website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website_hp")}
        />
      </div>

      {serverError && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact_name">
            {locale === "gu" ? "પૂરું નામ *" : "Full Name *"}
          </Label>
          <Input
            id="contact_name"
            placeholder="Your full name"
            {...register("full_name")}
            aria-invalid={!!errors.full_name}
          />
          {errors.full_name && (
            <p className="text-xs text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact_email">
            {locale === "gu" ? "ઈમેલ *" : "Email Address *"}
          </Label>
          <Input
            id="contact_email"
            type="email"
            placeholder="you@example.com"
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
          <Label htmlFor="contact_phone">
            {locale === "gu" ? "ફોન નંબર (વૈકલ્પિક)" : "Phone (Optional)"}
          </Label>
          <Input
            id="contact_phone"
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
          <Label htmlFor="contact_subject">
            {locale === "gu" ? "વિષય *" : "Subject *"}
          </Label>
          <Input
            id="contact_subject"
            placeholder="e.g. Bonafide Certificate / General Enquiry"
            {...register("subject")}
            aria-invalid={!!errors.subject}
          />
          {errors.subject && (
            <p className="text-xs text-red-600">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact_message">
          {locale === "gu" ? "સંદેશ *" : "Message *"}
        </Label>
        <Textarea
          id="contact_message"
          rows={4}
          placeholder="Write your message here..."
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-[#12372A] hover:bg-[#0D2920] text-[#F6F4ED] h-10 px-6"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 mr-2 animate-spin" />
            {locale === "gu" ? "મોકલાઈ રહ્યું છે..." : "Sending..."}
          </>
        ) : (
          <>
            <Send className="size-4 mr-2 text-[#C69B5B]" />
            {locale === "gu" ? "સંદેશ મોકલો" : "Send Message"}
          </>
        )}
      </Button>
    </form>
  );
}
