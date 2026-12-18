import type { RoleName } from "@/types/database";

const PERMISSIONS_BY_ROLE: Record<RoleName, string[]> = {
  super_admin: ["*"],
  admin: [
    "dashboard",
    "settings",
    "notices",
    "events",
    "courses",
    "departments",
    "faculty",
    "gallery",
    "admissions",
    "messages",
    "resources",
    "calendar",
    "files",
    "seo",
    "logs",
    "facilities",
  ],
  editor: [
    "dashboard",
    "notices",
    "events",
    "courses",
    "departments",
    "faculty",
    "gallery",
    "resources",
    "calendar",
    "files",
    "facilities",
  ],
  admissions_officer: ["dashboard", "admissions", "messages"],
  faculty_coordinator: [
    "dashboard",
    "departments",
    "courses",
    "faculty",
    "resources",
    "calendar",
    "files",
  ],
};

export function canAccessModule(roleName: RoleName, moduleKey: string): boolean {
  if (roleName === "super_admin") return true;
  return PERMISSIONS_BY_ROLE[roleName]?.includes(moduleKey) ?? false;
}
