import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const strongPasswordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required."),
    new_password: z
      .string()
      .min(12, "New password must be at least 12 characters long.")
      .max(128, "Password is too long.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number.")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character."
      ),
    confirm_password: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "New password and confirmation do not match.",
    path: ["confirm_password"],
  })
  .refine((data) => data.new_password !== data.current_password, {
    message: "New password must differ from the temporary password.",
    path: ["new_password"],
  });

export async function POST(request: Request) {
  try {
    const session = await requireAdminApi(undefined, {
      allowPendingPasswordChange: true,
    });

    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(
      `admin-pw-change:${session.userId}:${ip}`,
      5,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many password change attempts. Try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = strongPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid password input." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Verify current password with Supabase Auth before updating
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: session.email,
      password: parsed.data.current_password,
    });

    if (verifyError) {
      return NextResponse.json(
        { error: "Current temporary password is incorrect." },
        { status: 400 }
      );
    }

    const { error: updateAuthError } = await supabase.auth.updateUser({
      password: parsed.data.new_password,
    });

    if (updateAuthError) {
      return NextResponse.json(
        { error: updateAuthError.message || "Could not update password." },
        { status: 400 }
      );
    }

    const nowIso = new Date().toISOString();
    const { error: profileUpdateError } = await supabase
      .from("profiles")
      .update({
        must_change_password: false,
        password_changed_at: nowIso,
      })
      .eq("id", session.userId);

    if (profileUpdateError) {
      return NextResponse.json(
        { error: "Password updated, but profile state update failed." },
        { status: 500 }
      );
    }

    await supabase.from("activity_logs").insert({
      actor_id: session.userId,
      actor_email: session.email,
      action: "PASSWORD_CHANGED",
      entity_type: "profiles",
      entity_id: session.userId,
      summary: "Completed mandatory initial password change",
      ip_address: ip,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Unexpected error updating password." },
      { status: 500 }
    );
  }
}
