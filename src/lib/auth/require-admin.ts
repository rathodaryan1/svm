import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { canAccessModule } from "@/lib/auth/permissions";
import type { Profile, RoleName } from "@/types/database";

export { canAccessModule };

export interface AdminSession {
  userId: string;
  email: string;
  profile: Profile;
  roleName: RoleName;
}

const VALID_ADMIN_ROLES: RoleName[] = [
  "super_admin",
  "admin",
  "editor",
  "admissions_officer",
  "faculty_coordinator",
];

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*, role:roles(*)")
      .eq("id", user.id)
      .single();

    if (profileError || !profile || !profile.is_active) {
      return null;
    }

    const roleObj = Array.isArray(profile.role)
      ? profile.role[0]
      : profile.role;
    const roleName = roleObj?.name as RoleName | undefined;

    if (!roleName || !VALID_ADMIN_ROLES.includes(roleName)) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email || profile.email,
      profile: {
        ...profile,
        role: roleObj ?? null,
      } as Profile,
      roleName,
    };
  } catch {
    return null;
  }
}

export async function requireAdminPage(
  allowedRoles?: RoleName[]
): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login?error=unauthorized");
  }

  if (session.profile.must_change_password) {
    redirect("/admin/change-password");
  }

  if (allowedRoles && !allowedRoles.includes(session.roleName)) {
    redirect("/admin/dashboard?error=forbidden");
  }

  return session;
}

export async function requireAdminApi(
  allowedRoles?: RoleName[],
  options?: { allowPendingPasswordChange?: boolean }
): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  if (
    !options?.allowPendingPasswordChange &&
    session.profile.must_change_password
  ) {
    throw new Error("PASSWORD_CHANGE_REQUIRED");
  }
  if (allowedRoles && !allowedRoles.includes(session.roleName)) {
    throw new Error("FORBIDDEN");
  }
  return session;
}
