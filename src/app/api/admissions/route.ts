import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { admissionEnquirySchema } from "@/lib/validations/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/env";

function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `SVCCA-${year}-${random}`;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`admissions:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many enquiry submissions. Please try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = admissionEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Validation failed." },
        { status: 400 }
      );
    }

    if (parsed.data.website_hp && parsed.data.website_hp.length > 0) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Configure Supabase environment variables to store live admission enquiries.",
        },
        { status: 503 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    );

    const reference_number = generateReferenceNumber();

    const { error } = await supabase.from("admissions").insert({
      reference_number,
      student_name: parsed.data.student_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      course_id: parsed.data.course_id || null,
      course_interested: parsed.data.course_interested,
      academic_year: parsed.data.academic_year,
      previous_qualification: parsed.data.previous_qualification,
      percentage_or_grade: parsed.data.percentage_or_grade || null,
      city: parsed.data.city || null,
      message: parsed.data.message || null,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Could not save admission enquiry. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        reference_number,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error." },
      { status: 500 }
    );
  }
}
