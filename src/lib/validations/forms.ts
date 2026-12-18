import { z } from "zod";

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const admissionEnquirySchema = z.object({
  student_name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => indianPhoneRegex.test(val.replace(/\s+/g, "")),
      "Please enter a valid 10-digit Indian mobile number"
    ),
  course_id: z.string().uuid().optional().nullable().or(z.literal("")),
  course_interested: z
    .string()
    .trim()
    .min(2, "Please select a programme of interest")
    .max(200),
  academic_year: z
    .string()
    .trim()
    .min(4, "Please specify the academic year")
    .max(30),
  previous_qualification: z
    .string()
    .trim()
    .min(2, "Please enter your previous qualification")
    .max(200),
  percentage_or_grade: z.string().trim().max(40).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  website_hp: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type AdmissionEnquiryInput = z.infer<typeof admissionEnquirySchema>;

export const contactMessageSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || indianPhoneRegex.test(val.replace(/\s+/g, "")),
      "Please enter a valid 10-digit mobile number"
    ),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
  website_hp: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 90);
}
