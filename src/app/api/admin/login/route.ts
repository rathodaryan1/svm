import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  password: z.string().min(1, "Password is required.").max(200),
});

const VALID_ADMIN_ROLES = new Set([
  "super_admin",
  "admin",
  "editor",
  "admissions_officer",
  "faculty_coordinator",
]);

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials format." },
        { status: 400 }
      );
    }

    const ip = getClientIp(request.headers);
    const emailLower = parsed.data.email.toLowerCase();
    const rate = checkRateLimit(
      `admin-login:${ip}:${emailLower}`,
      7,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many login attempts. Please try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email: emailLower,
        password: parsed.data.password,
      });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, is_active, must_change_password, role:roles(name)")
      .eq("id", authData.user.id)
      .single();

    const roleObj = Array.isArray(profile?.role)
      ? profile?.role[0]
      : profile?.role;
    const roleName = roleObj?.name as string | undefined;

    if (
      profileError ||
      !profile ||
      !profile.is_active ||
      !roleName ||
      !VALID_ADMIN_ROLES.has(roleName)
    ) {
      await supabase.auth.signOut();
      return NextResponse.json(
        {
          error:
            "Your account is not authorized or active in the college admin roster.",
        },
        { status: 403 }
      );
    }

    await supabase
      .from("profiles")
      .update({ last_login_at: new Date().toISOString() })
      .eq("id", authData.user.id);

    await supabase.from("activity_logs").insert({
      actor_id: authData.user.id,
      actor_email: emailLower,
      action: "LOGIN",
      entity_type: "profiles",
      entity_id: authData.user.id,
      summary: `Administrator signed in (${roleName})`,
      ip_address: ip,
    });

    return NextResponse.json({
      success: true,
      must_change_password: Boolean(profile.must_change_password),
    });
  } catch {
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
