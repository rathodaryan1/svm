# Quality Assurance (QA) Report

**Project:** Swami Vivekanand College of Commerce and Arts, Palitana — Official Website  
**Verification Date:** December 18, 2026  

---

## 1. Automated Static Checks & Build Verification

| Check | Command | Result |
| --- | --- | --- |
| TypeScript Type Check | `npx tsc --noEmit` | **Passed** (0 errors) |
| ESLint (Next.js + React 19 rules) | `npm run lint` | **Passed** (0 errors, 0 warnings) |
| Production Build (Turbopack + Cache Components) | `npm run build` | **Passed** (39/39 static & dynamic routes generated cleanly) |

---

## 2. Live Production Server Route & Security Checks (`next start -p 3099`)

Tested against the compiled production build:

- **Public Routes (HTTP 200 Verified):**
  - `/` (Home)
  - `/about` (About Us)
  - `/academics` (Academics & Programmes)
  - `/admissions` (Admissions & Online Enquiry)
  - `/faculty` (Faculty Directory)
  - `/facilities` (Campus Facilities)
  - `/student-corner` (Student Corner & Academic Calendar)
  - `/notices` (Notices & Circulars)
  - `/events` (Campus Events)
  - `/gallery` (Photo Gallery + Lightbox)
  - `/contact` (Contact Us + Map + Form)
  - `/robots.txt`
  - `/sitemap.xml`
  - `/admin/login`
- **Admin Route Protection:**
  - Unauthenticated requests to `/admin/dashboard` are redirected (`307` via `src/proxy.ts`) to `/admin/login`.
- **API Authorization & Input Validation:**
  - Unauthenticated `GET /api/admin/records?table=notices` returns `401 Unauthorized`.
  - Invalid payload `POST /api/admissions` returns `400 Bad Request` via Zod validation.

---

## 3. Architecture, Security & Content Integrity Audit

- **Row Level Security (RLS):** Enabled on all 17 tables in `supabase/migrations/002_rls_policies.sql`. Public visitors can only `SELECT` published non-expired content and can only `INSERT` into `admissions` (`status = 'new'`) and `contact_messages` (`status = 'unread'`). Visitors cannot read private enquiries or messages.
- **Role-Based Access Control:** Enforced both in Supabase RLS (`is_admin()`, `has_admin_role()`) and in server-side Next.js API routes (`requireAdminApi()`, `canAccessModule()`).
- **Service Role Key Isolation:** `SUPABASE_SERVICE_ROLE_KEY` is referenced strictly inside `src/lib/supabase/admin.ts` and `src/lib/supabase/env.ts` for server-side `super_admin` user provisioning (`/api/admin/users`) and is never bundled for the browser.
- **Spam & Upload Safeguards:** IP rate limiting (`5` requests per `15` minutes) and hidden honeypot fields protect `/api/admissions` and `/api/contact`; `/api/admin/upload` validates MIME types and enforces 5 MB (images) / 10 MB (documents) size limits.
- **Institutional Integrity:** No UGC, NAAC, university affiliation, AISHE, principal names, faculty credentials, placement stats, or official crests were fabricated; all unverified sample entries are explicitly labelled as `[Sample / To Be Verified]`.

---

## 4. Known Environment-Dependent Scope (Requires Live Supabase Credentials)

Because live Supabase project credentials (`.env.local`) are not provisioned in this workspace:
- Live end-to-end database inserts/updates/deletes, Supabase Auth sign-in, and Supabase Storage uploads could not be executed against a remote Supabase instance during this QA pass.
- After adding `.env.local` and running the 3 migration scripts + `seed.sql`, run an interactive smoke test on `/admin/login`, create/publish a notice with a PDF attachment, and submit one test enquiry at `/admissions#enquiry-form`.
