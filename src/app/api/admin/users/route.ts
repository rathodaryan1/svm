import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isServiceRoleConfigured } from "@/lib/supabase/env";

const createUserSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(150),
  password: z.string().min(10, "Password must be at least 10 characters"),
  role_id: z.string().uuid(),
  designation: z.string().trim().max(120).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const session = await requireAdminApi(["super_admin"]);

    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        {
          error:
            "SUPABASE_SERVICE_ROLE_KEY is not configured on the server. Add it to .env.local to provision admin accounts from the dashboard.",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const adminClient = createAdminSupabaseClient();
    const { data: createdAuth, error: authError } =
      await adminClient.auth.admin.createUser({
        email: parsed.data.email,
        password: parsed.data.password,
        email_confirm: true,
        user_metadata: { full_name: parsed.data.full_name },
      });

    if (authError || !createdAuth.user) {
      return NextResponse.json(
        { error: authError?.message || "Failed to create auth user." },
        { status: 400 }
      );
    }

    const { data: profile, error: profileError } = await adminClient
      .from("profiles")
      .insert({
        id: createdAuth.user.id,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        role_id: parsed.data.role_id,
        designation: parsed.data.designation || null,
        is_active: true,
        must_change_password: true,
      })
      .select("*, role:roles(id, name, display_name)")
      .single();

    if (profileError) {
      await adminClient.auth.admin.deleteUser(createdAuth.user.id);
      return NextResponse.json(
        { error: profileError.message },
        { status: 400 }
      );
    }

    const serverClient = await createServerSupabaseClient();
    await serverClient.from("activity_logs").insert({
      actor_id: session.userId,
      actor_email: session.email,
      action: "CREATE_USER",
      entity_type: "profiles",
      entity_id: createdAuth.user.id,
      summary: `Provisioned admin account for ${parsed.data.email}`,
    });

    return NextResponse.json({ data: profile }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (err instanceof Error && err.message === "PASSWORD_CHANGE_REQUIRED") {
      return NextResponse.json(
        { error: "Initial password change required." },
        { status: 403 }
      );
    }
    if (err instanceof Error && err.message === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
