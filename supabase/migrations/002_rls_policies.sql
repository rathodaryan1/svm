-- ============================================================================
-- SWAMI VIVEKANAND COLLEGE OF COMMERCE AND ARTS, PALITANA
-- Migration 002: Row Level Security (RLS) & Role Helper Functions
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Helper Functions (SECURITY DEFINER with fixed search_path)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT r.name
  FROM public.profiles p
  JOIN public.roles r ON r.id = p.role_id
  WHERE p.id = auth.uid()
    AND p.is_active = TRUE
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    JOIN public.roles r ON r.id = p.role_id
    WHERE p.id = auth.uid()
      AND p.is_active = TRUE
      AND r.name IN ('super_admin', 'admin', 'editor', 'admissions_officer', 'faculty_coordinator')
  );
$$;

CREATE OR REPLACE FUNCTION public.has_admin_role(allowed_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    JOIN public.roles r ON r.id = p.role_id
    WHERE p.id = auth.uid()
      AND p.is_active = TRUE
      AND r.name = ANY(allowed_roles)
  );
$$;

-- ----------------------------------------------------------------------------
-- Enable RLS on ALL tables
-- ----------------------------------------------------------------------------
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academic_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 1. ROLES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Admins can view roles"
  ON public.roles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Super admins can manage roles"
  ON public.roles FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin']));

-- ----------------------------------------------------------------------------
-- 2. PROFILES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.has_admin_role(ARRAY['super_admin', 'admin']));

CREATE POLICY "Super admins can manage profiles"
  ON public.profiles FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin']));

CREATE POLICY "Users can update own non-role profile fields"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- ----------------------------------------------------------------------------
-- 3. DEPARTMENTS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published departments"
  ON public.departments FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage departments"
  ON public.departments FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 4. COURSES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published courses"
  ON public.courses FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage courses"
  ON public.courses FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 5. FACULTY Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published faculty"
  ON public.faculty FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage faculty"
  ON public.faculty FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 6. NOTICES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read active published notices"
  ON public.notices FOR SELECT
  TO anon, authenticated
  USING (
    (status = 'published' AND (expires_at IS NULL OR expires_at > NOW()))
    OR public.is_admin()
  );

CREATE POLICY "Authorized admins can manage notices"
  ON public.notices FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']));

-- ----------------------------------------------------------------------------
-- 7. EVENTS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published events"
  ON public.events FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage events"
  ON public.events FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']));

-- ----------------------------------------------------------------------------
-- 8. GALLERY Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published gallery"
  ON public.gallery FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage gallery"
  ON public.gallery FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']));

-- ----------------------------------------------------------------------------
-- 9. ADMISSIONS Policies (Strict privacy: public can only INSERT)
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can submit admission enquiries"
  ON public.admissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new');

CREATE POLICY "Authorized staff can read admission enquiries"
  ON public.admissions FOR SELECT
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']));

CREATE POLICY "Authorized staff can update admission enquiries"
  ON public.admissions FOR UPDATE
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']));

CREATE POLICY "Admins can delete admission enquiries"
  ON public.admissions FOR DELETE
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin']));

-- ----------------------------------------------------------------------------
-- 10. CONTACT MESSAGES Policies (Strict privacy: public can only INSERT)
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can submit contact messages"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'unread');

CREATE POLICY "Authorized admins can read contact messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']));

CREATE POLICY "Authorized admins can update contact messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'admissions_officer']));

CREATE POLICY "Admins can delete contact messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin']));

-- ----------------------------------------------------------------------------
-- 11. RESOURCES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published resources"
  ON public.resources FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage resources"
  ON public.resources FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 12. ACADEMIC CALENDAR Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published academic calendar"
  ON public.academic_calendar FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage academic calendar"
  ON public.academic_calendar FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 13. FACILITIES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published facilities"
  ON public.facilities FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Authorized admins can manage facilities"
  ON public.facilities FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor']));

-- ----------------------------------------------------------------------------
-- 14. WEBSITE SETTINGS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read website settings"
  ON public.website_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admins can update website settings"
  ON public.website_settings FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin']));

-- ----------------------------------------------------------------------------
-- 15. SOCIAL LINKS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read active social links"
  ON public.social_links FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Admins can manage social links"
  ON public.social_links FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin']));

-- ----------------------------------------------------------------------------
-- 16. MEDIA FILES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Admins can read media files"
  ON public.media_files FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Authorized admins can manage media files"
  ON public.media_files FOR ALL
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']))
  WITH CHECK (public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator']));

-- ----------------------------------------------------------------------------
-- 17. ACTIVITY LOGS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY "Admins can view activity logs"
  ON public.activity_logs FOR SELECT
  TO authenticated
  USING (public.has_admin_role(ARRAY['super_admin', 'admin']));

CREATE POLICY "Authenticated admins can insert activity logs"
  ON public.activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());
