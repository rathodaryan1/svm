import { cacheLife, cacheTag } from "next/cache";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import {
  FALLBACK_CALENDAR,
  FALLBACK_COURSES,
  FALLBACK_DEPARTMENTS,
  FALLBACK_EVENTS,
  FALLBACK_FACILITIES,
  FALLBACK_FACULTY,
  FALLBACK_GALLERY,
  FALLBACK_NOTICES,
  FALLBACK_RESOURCES,
  FALLBACK_SETTINGS,
  FALLBACK_SOCIAL_LINKS,
} from "@/lib/data/fallback-data";
import type {
  AcademicCalendarEntry,
  CollegeEvent,
  Course,
  Department,
  Facility,
  Faculty,
  GalleryItem,
  Notice,
  SocialLink,
  StudentResource,
  WebsiteSettings,
} from "@/types/database";

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  "use cache";
  cacheTag("website_settings");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_SETTINGS;

  try {
    const { data, error } = await supabase
      .from("website_settings")
      .select("*")
      .eq("setting_key", "primary")
      .maybeSingle();

    if (error || !data) return FALLBACK_SETTINGS;
    return {
      ...FALLBACK_SETTINGS,
      ...data,
      objectives: Array.isArray(data.objectives)
        ? data.objectives
        : FALLBACK_SETTINGS.objectives,
      page_seo:
        data.page_seo && typeof data.page_seo === "object"
          ? data.page_seo
          : {},
    } as WebsiteSettings;
  } catch {
    return FALLBACK_SETTINGS;
  }
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  "use cache";
  cacheTag("social_links");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_SOCIAL_LINKS;

  try {
    const { data, error } = await supabase
      .from("social_links")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return FALLBACK_SOCIAL_LINKS;
    return data as SocialLink[];
  } catch {
    return FALLBACK_SOCIAL_LINKS;
  }
}

export async function getPublishedDepartments(): Promise<Department[]> {
  "use cache";
  cacheTag("departments");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_DEPARTMENTS;

  try {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true });

    if (error || !data) return FALLBACK_DEPARTMENTS;
    return data as Department[];
  } catch {
    return FALLBACK_DEPARTMENTS;
  }
}

export async function getPublishedCourses(): Promise<Course[]> {
  "use cache";
  cacheTag("courses");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_COURSES;

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*, department:departments(*)")
      .eq("status", "published")
      .order("display_order", { ascending: true });

    if (error || !data) return FALLBACK_COURSES;
    return data as Course[];
  } catch {
    return FALLBACK_COURSES;
  }
}

export async function getPublishedFaculty(): Promise<Faculty[]> {
  "use cache";
  cacheTag("faculty");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_FACULTY;

  try {
    const { data, error } = await supabase
      .from("faculty")
      .select("*, department:departments(*)")
      .eq("status", "published")
      .order("display_order", { ascending: true });

    if (error || !data) return FALLBACK_FACULTY;
    return data as Faculty[];
  } catch {
    return FALLBACK_FACULTY;
  }
}

export async function getPublishedNotices(): Promise<Notice[]> {
  "use cache";
  cacheTag("notices");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_NOTICES;

  try {
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .eq("status", "published")
      .order("is_pinned", { ascending: false })
      .order("published_at", { ascending: false });

    if (error || !data) return FALLBACK_NOTICES;
    const now = Date.now();
    return (data as Notice[]).filter(
      (n) => !n.expires_at || new Date(n.expires_at).getTime() > now
    );
  } catch {
    return FALLBACK_NOTICES;
  }
}

export async function getCachedTimestamp(): Promise<number> {
  "use cache";
  cacheTag("events");
  cacheLife("minutes");
  return Date.now();
}

export async function getPublishedEvents(): Promise<CollegeEvent[]> {
  "use cache";
  cacheTag("events");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_EVENTS;

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("status", "published")
      .order("event_date", { ascending: false });

    if (error || !data) return FALLBACK_EVENTS;
    return data as CollegeEvent[];
  } catch {
    return FALLBACK_EVENTS;
  }
}

export async function getPublishedGallery(): Promise<GalleryItem[]> {
  "use cache";
  cacheTag("gallery");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_GALLERY;

  try {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true })
      .order("published_at", { ascending: false });

    if (error || !data) return FALLBACK_GALLERY;
    return data as GalleryItem[];
  } catch {
    return FALLBACK_GALLERY;
  }
}

export async function getPublishedFacilities(): Promise<Facility[]> {
  "use cache";
  cacheTag("facilities");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_FACILITIES;

  try {
    const { data, error } = await supabase
      .from("facilities")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true });

    if (error || !data) return FALLBACK_FACILITIES;
    return data as Facility[];
  } catch {
    return FALLBACK_FACILITIES;
  }
}

export async function getPublishedResources(): Promise<StudentResource[]> {
  "use cache";
  cacheTag("resources");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_RESOURCES;

  try {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) return FALLBACK_RESOURCES;
    return data as StudentResource[];
  } catch {
    return FALLBACK_RESOURCES;
  }
}

export async function getPublishedCalendar(): Promise<AcademicCalendarEntry[]> {
  "use cache";
  cacheTag("academic_calendar");
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_CALENDAR;

  try {
    const { data, error } = await supabase
      .from("academic_calendar")
      .select("*")
      .eq("status", "published")
      .order("start_date", { ascending: true });

    if (error || !data) return FALLBACK_CALENDAR;
    return data as AcademicCalendarEntry[];
  } catch {
    return FALLBACK_CALENDAR;
  }
}
