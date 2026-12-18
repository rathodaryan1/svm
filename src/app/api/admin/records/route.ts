import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { canAccessModule, requireAdminApi } from "@/lib/auth/require-admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const TABLE_TO_MODULE = {
  notices: "notices",
  events: "events",
  courses: "courses",
  departments: "departments",
  faculty: "faculty",
  gallery: "gallery",
  admissions: "admissions",
  contact_messages: "messages",
  resources: "resources",
  academic_calendar: "calendar",
  facilities: "facilities",
  website_settings: "settings",
  social_links: "settings",
  media_files: "files",
  activity_logs: "logs",
  roles: "users",
  profiles: "users",
} as const;

type AllowedTable = keyof typeof TABLE_TO_MODULE;

function isAllowedTable(value: string | null): value is AllowedTable {
  return Boolean(value && value in TABLE_TO_MODULE);
}

async function logAdminActivity(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
  actorId: string,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId: string | null,
  summary: string
) {
  await supabase.from("activity_logs").insert({
    actor_id: actorId,
    actor_email: actorEmail,
    action,
    entity_type: entityType,
    entity_id: entityId,
    summary,
  });
}

function revalidatePublicCache(table: AllowedTable) {
  const publicTags: AllowedTable[] = [
    "notices",
    "events",
    "courses",
    "departments",
    "faculty",
    "gallery",
    "resources",
    "academic_calendar",
    "facilities",
    "website_settings",
    "social_links",
  ];
  if (publicTags.includes(table)) {
    revalidateTag(table, "max");
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const table = searchParams.get("table");

    if (!isAllowedTable(table)) {
      return NextResponse.json({ error: "Invalid table." }, { status: 400 });
    }

    const session = await requireAdminApi();
    const moduleKey = TABLE_TO_MODULE[table];

    if (
      moduleKey === "users"
        ? session.roleName !== "super_admin" && session.roleName !== "admin"
        : !canAccessModule(session.roleName, moduleKey)
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const supabase = await createServerSupabaseClient();
    let selectClause = "*";
    if (table === "courses" || table === "faculty") {
      selectClause = "*, department:departments(id, name, name_gu)";
    } else if (table === "profiles") {
      selectClause = "*, role:roles(id, name, display_name)";
    }

    const orderColumn =
      table === "website_settings"
        ? "created_at"
        : table === "departments" ||
          table === "courses" ||
          table === "faculty" ||
          table === "facilities" ||
          table === "gallery" ||
          table === "social_links"
        ? "display_order"
        : "created_at";

    const ascending =
      orderColumn === "display_order" ? true : false;

    const { data, error } = await supabase
      .from(table)
      .select(selectClause)
      .order(orderColumn, { ascending });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data: data ?? [] });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (err instanceof Error && err.message === "PASSWORD_CHANGE_REQUIRED") {
      return NextResponse.json(
        { error: "Initial password change is required before accessing admin APIs." },
        { status: 403 }
      );
    }
    if (err instanceof Error && err.message === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const table = body?.table as string | null;
    const payload = body?.data as Record<string, unknown> | undefined;

    if (!isAllowedTable(table) || !payload || typeof payload !== "object") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    if (
      table === "activity_logs" ||
      table === "roles" ||
      table === "profiles"
    ) {
      return NextResponse.json(
        { error: "Direct creation on this table is not permitted." },
        { status: 403 }
      );
    }

    const session = await requireAdminApi();
    const moduleKey = TABLE_TO_MODULE[table];
    if (!canAccessModule(session.roleName, moduleKey)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const supabase = await createServerSupabaseClient();
    const insertData: Record<string, unknown> = { ...payload };
    delete insertData.id;
    delete insertData.created_at;
    delete insertData.updated_at;

    if (table === "notices" || table === "events") {
      insertData.created_by = session.userId;
    }

    const { data, error } = await supabase
      .from(table)
      .insert(insertData)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    await logAdminActivity(
      supabase,
      session.userId,
      session.email,
      "CREATE",
      table,
      data?.id ? String(data.id) : null,
      `Created record in ${table}`
    );

    revalidatePublicCache(table);
    return NextResponse.json({ data }, { status: 201 });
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
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const table = body?.table as string | null;
    const id = body?.id as string | undefined;
    const payload = body?.data as Record<string, unknown> | undefined;

    if (
      !isAllowedTable(table) ||
      !id ||
      !payload ||
      typeof payload !== "object"
    ) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    if (table === "activity_logs") {
      return NextResponse.json(
        { error: "Activity logs are immutable." },
        { status: 403 }
      );
    }

    const session = await requireAdminApi();
    const moduleKey = TABLE_TO_MODULE[table];

    if (moduleKey === "users" && session.roleName !== "super_admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (moduleKey !== "users" && !canAccessModule(session.roleName, moduleKey)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const supabase = await createServerSupabaseClient();
    const updateData: Record<string, unknown> = { ...payload };
    delete updateData.id;
    delete updateData.created_at;
    delete updateData.updated_at;
    delete updateData.department;
    delete updateData.role;

    const { data, error } = await supabase
      .from(table)
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    await logAdminActivity(
      supabase,
      session.userId,
      session.email,
      "UPDATE",
      table,
      id,
      `Updated record in ${table}`
    );

    revalidatePublicCache(table);
    return NextResponse.json({ data });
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
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const table = body?.table as string | null;
    const id = body?.id as string | undefined;

    if (!isAllowedTable(table) || !id) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    if (
      table === "activity_logs" ||
      table === "website_settings" ||
      table === "roles"
    ) {
      return NextResponse.json(
        { error: "Deleting from this table is not allowed." },
        { status: 403 }
      );
    }

    const session = await requireAdminApi();
    const moduleKey = TABLE_TO_MODULE[table];

    if (
      (table === "admissions" || table === "contact_messages") &&
      session.roleName !== "super_admin" &&
      session.roleName !== "admin"
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (!canAccessModule(session.roleName, moduleKey)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const supabase = await createServerSupabaseClient();

    // If deleting a media_files record, remove the object from Supabase Storage as well
    if (table === "media_files") {
      const { data: fileRow } = await supabase
        .from("media_files")
        .select("bucket_name, storage_path")
        .eq("id", id)
        .single();

      if (fileRow) {
        await supabase.storage
          .from(fileRow.bucket_name)
          .remove([fileRow.storage_path]);
      }
    }

    const { error } = await supabase.from(table).delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    await logAdminActivity(
      supabase,
      session.userId,
      session.email,
      "DELETE",
      table,
      id,
      `Deleted record from ${table}`
    );

    revalidatePublicCache(table);
    return NextResponse.json({ success: true });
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
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
