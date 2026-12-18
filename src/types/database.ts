export type PublishStatus = "draft" | "published" | "archived";
export type AdmissionStatus = "new" | "contacted" | "in_progress" | "closed";
export type ContactMessageStatus = "unread" | "read" | "replied" | "archived";
export type RoleName =
  | "super_admin"
  | "admin"
  | "editor"
  | "admissions_officer"
  | "faculty_coordinator";

export interface Role {
  id: string;
  name: RoleName;
  display_name: string;
  description: string | null;
  permissions: string[];
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  role_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  designation: string | null;
  is_active: boolean;
  must_change_password: boolean;
  password_changed_at: string | null;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
  role?: Role | null;
}

export interface Department {
  id: string;
  name: string;
  name_gu: string | null;
  slug: string;
  code: string | null;
  description: string | null;
  description_gu: string | null;
  head_of_department: string | null;
  email: string | null;
  image_url: string | null;
  display_order: number;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  department_id: string | null;
  title: string;
  title_gu: string | null;
  slug: string;
  code: string | null;
  level: "undergraduate" | "postgraduate" | "diploma" | "certificate";
  duration: string;
  duration_gu: string | null;
  intake_capacity: number | null;
  eligibility: string | null;
  eligibility_gu: string | null;
  description: string | null;
  description_gu: string | null;
  syllabus_url: string | null;
  is_featured: boolean;
  display_order: number;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  department?: Department | null;
}

export interface Faculty {
  id: string;
  department_id: string | null;
  full_name: string;
  full_name_gu: string | null;
  slug: string;
  designation: string;
  designation_gu: string | null;
  qualification: string | null;
  specialization: string | null;
  experience_years: number | null;
  email: string | null;
  phone: string | null;
  bio: string | null;
  bio_gu: string | null;
  photo_url: string | null;
  is_featured: boolean;
  display_order: number;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  department?: Department | null;
}

export type NoticeCategory =
  | "general"
  | "examination"
  | "admission"
  | "circular"
  | "scholarship"
  | "event";

export interface Notice {
  id: string;
  title: string;
  title_gu: string | null;
  slug: string;
  category: NoticeCategory;
  summary: string | null;
  summary_gu: string | null;
  content: string | null;
  content_gu: string | null;
  attachment_url: string | null;
  attachment_name: string | null;
  is_pinned: boolean;
  is_featured: boolean;
  status: PublishStatus;
  published_at: string | null;
  expires_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export type EventCategory =
  | "academic"
  | "cultural"
  | "sports"
  | "seminar"
  | "nss"
  | "other";

export interface CollegeEvent {
  id: string;
  title: string;
  title_gu: string | null;
  slug: string;
  category: EventCategory;
  summary: string | null;
  summary_gu: string | null;
  description: string | null;
  description_gu: string | null;
  venue: string | null;
  venue_gu: string | null;
  event_date: string;
  end_date: string | null;
  cover_image_url: string | null;
  gallery_images: string[];
  is_featured: boolean;
  status: PublishStatus;
  published_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export type GalleryCategory =
  | "campus"
  | "events"
  | "academics"
  | "library"
  | "sports"
  | "cultural"
  | "other";

export interface GalleryItem {
  id: string;
  title: string;
  title_gu: string | null;
  category: GalleryCategory;
  caption: string | null;
  caption_gu: string | null;
  image_url: string;
  event_id: string | null;
  is_featured: boolean;
  display_order: number;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdmissionEnquiry {
  id: string;
  reference_number: string;
  student_name: string;
  email: string;
  phone: string;
  course_id: string | null;
  course_interested: string;
  academic_year: string;
  previous_qualification: string;
  percentage_or_grade: string | null;
  city: string | null;
  message: string | null;
  status: AdmissionStatus;
  admin_notes: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export type ResourceCategory =
  | "syllabus"
  | "timetable"
  | "study_material"
  | "form"
  | "exam_info"
  | "result"
  | "other";

export interface StudentResource {
  id: string;
  department_id: string | null;
  course_id: string | null;
  title: string;
  title_gu: string | null;
  category: ResourceCategory;
  description: string | null;
  description_gu: string | null;
  file_url: string | null;
  external_url: string | null;
  academic_year: string | null;
  semester: string | null;
  is_featured: boolean;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type CalendarEventType =
  | "academic"
  | "exam"
  | "holiday"
  | "admission"
  | "vacation"
  | "other";

export interface AcademicCalendarEntry {
  id: string;
  title: string;
  title_gu: string | null;
  description: string | null;
  description_gu: string | null;
  event_type: CalendarEventType;
  start_date: string;
  end_date: string | null;
  academic_year: string;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type FacilityCategory =
  | "library"
  | "classroom"
  | "laboratory"
  | "sports"
  | "campus"
  | "infrastructure";

export interface Facility {
  id: string;
  name: string;
  name_gu: string | null;
  slug: string;
  category: FacilityCategory;
  summary: string | null;
  summary_gu: string | null;
  description: string | null;
  description_gu: string | null;
  image_url: string | null;
  highlights: string[];
  display_order: number;
  is_featured: boolean;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PageSeoOverride {
  title?: string;
  description?: string;
  keywords?: string;
}

export interface WebsiteSettings {
  id: string;
  setting_key: string;
  college_name: string;
  college_name_gu: string | null;
  short_name: string | null;
  tagline: string | null;
  tagline_gu: string | null;
  location: string;
  location_gu: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  hero_title: string | null;
  hero_title_gu: string | null;
  hero_subtitle: string | null;
  hero_subtitle_gu: string | null;
  hero_image_url: string | null;
  announcement_text: string | null;
  announcement_text_gu: string | null;
  announcement_link: string | null;
  announcement_active: boolean;
  principal_name: string | null;
  principal_name_gu: string | null;
  principal_designation: string | null;
  principal_photo_url: string | null;
  principal_message: string | null;
  principal_message_gu: string | null;
  about_summary: string | null;
  about_summary_gu: string | null;
  history: string | null;
  history_gu: string | null;
  vision: string | null;
  vision_gu: string | null;
  mission: string | null;
  mission_gu: string | null;
  objectives: string[];
  management_info: string | null;
  management_info_gu: string | null;
  affiliation_note: string | null;
  affiliation_note_gu: string | null;
  official_address: string | null;
  official_address_gu: string | null;
  phone: string | null;
  secondary_phone: string | null;
  email: string | null;
  admissions_email: string | null;
  office_hours: string | null;
  office_hours_gu: string | null;
  google_maps_embed_url: string | null;
  google_maps_link: string | null;
  admission_banner_title: string | null;
  admission_banner_title_gu: string | null;
  admission_banner_text: string | null;
  admission_banner_text_gu: string | null;
  admissions_open: boolean;
  current_academic_year: string | null;
  seo_default_title: string | null;
  seo_default_description: string | null;
  seo_keywords: string | null;
  og_image_url: string | null;
  page_seo: Record<string, PageSeoOverride>;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon_name: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MediaFile {
  id: string;
  file_name: string;
  storage_path: string;
  bucket_name: string;
  public_url: string;
  mime_type: string;
  file_size: number;
  folder: string;
  uploaded_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  summary: string;
  metadata: Record<string, unknown>;
  ip_address: string | null;
  created_at: string;
}
