# Swami Vivekanand College of Commerce and Arts, Palitana — Official Website

A full-stack institutional web platform and administrative CMS built for **Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India**.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components, `proxy.ts`)
- **Language & Styling:** TypeScript, Tailwind CSS v4, Shadcn UI (`radix-nova`), Lucide React
- **Database, Auth & Storage:** Supabase PostgreSQL (with Row Level Security), Supabase Auth, Supabase Storage
- **Forms & Validation:** React Hook Form, Zod v4 (`@hookform/resolvers`)
- **Analytics & Motion:** Recharts, Framer Motion, Sonner
- **Deployment Target:** Vercel

---

## Project Structure

```text
d:\svm\
├── public\images\                  # Campus & facility visuals + portrait placeholders
├── supabase\
│   ├── migrations\
│   │   ├── 001_initial_schema.sql  # 17 normalized PostgreSQL tables + indexes + triggers
│   │   ├── 002_rls_policies.sql    # Strict Row Level Security & role helper functions
│   │   └── 003_storage_setup.sql   # Storage buckets (college-media, college-documents) & policies
│   └── seed.sql                    # Clearly labelled sample/placeholder institutional records
├── src\
│   ├── app\
│   │   ├── (public)\               # 11 public institutional routes
│   │   ├── admin\                  # /admin/login + 16 protected admin modules
│   │   ├── api\                    # Public form APIs + authenticated admin CRUD/upload/users APIs
│   │   ├── robots.ts               # Dynamic robots.txt
│   │   └── sitemap.ts              # Dynamic sitemap.xml
│   ├── components\
│   │   ├── admin\                  # AdminShell, CrudModule, FileUploadField, DashboardOverview
│   │   ├── forms\                  # AdmissionEnquiryForm, ContactForm
│   │   ├── homepage\               # HomeView
│   │   ├── layout\                 # SiteHeader, SiteFooter, PageHeader
│   │   ├── providers\              # LanguageProvider (English & Gujarati)
│   │   ├── public\                 # Client views for all public pages
│   │   ├── seo\                    # EducationalOrganization JSON-LD schema
│   │   └── ui\                     # Shadcn UI primitives
│   ├── config\site.ts              # Navigation & category constants
│   ├── lib\
│   │   ├── auth\                   # Server-side admin session guard & role permissions
│   │   ├── data\                   # Cached public data fetchers + labelled fallback data
│   │   ├── i18n\                   # English & Gujarati dictionaries + localized selector
│   │   ├── security\               # IP sliding-window rate limiter
│   │   ├── seo\                    # Dynamic metadata builder
│   │   ├── supabase\               # Browser, Server, Public, and Server-only Admin clients
│   │   └── validations\            # Zod schemas & slugify helper
│   ├── proxy.ts                    # Next.js 16 Proxy protecting /admin/* routes
│   └── types\database.ts           # TypeScript interfaces matching all 17 tables
└── .env.example                    # Required environment variables template
```

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and supply your Supabase project keys:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only service role key (never exposed to browser)
- `NEXT_PUBLIC_SITE_URL`: `http://localhost:3000` locally, or your production domain

> **Note:** Until Supabase keys are configured, public pages gracefully display clearly labelled placeholder records from `src/lib/data/fallback-data.ts`, and `/admin` routes redirect to `/admin/login?setup=required`.

### 3. Run Supabase SQL Migrations & Seed Data

In your **Supabase Dashboard → SQL Editor**, execute the scripts in exact order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_rls_policies.sql`
3. `supabase/migrations/003_storage_setup.sql`
4. `supabase/migrations/004_initial_admin_security.sql`
5. `supabase/seed.sql` (populates roles, default settings, and clearly labelled sample records)

### 4. Storage Setup Verification

Running `003_storage_setup.sql` creates two public-read / admin-write buckets:

- `college-media`: Images (`image/jpeg`, `image/png`, `image/webp`, `image/svg+xml`), max 5 MB
- `college-documents`: PDFs & Word docs (`application/pdf`, `.doc`, `.docx`), max 10 MB

Confirm both buckets appear under **Supabase Dashboard → Storage** with RLS policies enabled.

### 5. Provision the Initial Super Administrator (Secure Server-Side Script)

No hardcoded administrator credentials are embedded in frontend or client code.

1. Add your server-only setup variables to `.env.local`:
   ```env
   INITIAL_ADMIN_EMAIL=admin@svccapalitana.edu.in
   INITIAL_ADMIN_PASSWORD=your-temporary-password
   INITIAL_ADMIN_NAME=Super Administrator
   ```
2. Run the idempotent setup script:
   ```bash
   npm run setup:admin
   ```
3. Sign in at `http://localhost:3000/admin/login`. On first login, `/admin/dashboard` automatically requires you to set a new strong password (minimum 12 characters with uppercase, lowercase, number, and symbol) at `/admin/change-password` before granting dashboard access.
4. Once logged in and password-changed, remove `INITIAL_ADMIN_PASSWORD` from `.env.local`. Additional accounts (`admin`, `editor`, `admissions_officer`, `faculty_coordinator`) can be provisioned under `/admin/users`.

### 6. Start the Development Server

```bash
npm run dev
```

Verify production compilation anytime with:

```bash
npm run build
```

---

## Vercel Deployment Instructions

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository in **Vercel → Add New Project**.
3. Configure the exact environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (mark as Sensitive / Production & Preview server-only)
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://svccapalitana.edu.in`)
4. Deploy (`next build` runs automatically).
5. In **Supabase Dashboard → Authentication → URL Configuration**, add your Vercel production URL to **Site URL** and **Redirect URLs**.
6. Log in to `/admin/settings` and `/admin/seo` to upload the official college logo, replace all `[Sample / To Be Verified]` placeholders with verified institutional details, and publish content.
