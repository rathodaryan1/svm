-- ============================================================================
-- SWAMI VIVEKANAND COLLEGE OF COMMERCE AND ARTS, PALITANA
-- Migration 003: Supabase Storage Buckets & Policies
-- ============================================================================

-- Create buckets for institutional media and official PDF documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'college-media',
    'college-media',
    TRUE,
    5242880, -- 5 MB limit for images
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  ),
  (
    'college-documents',
    'college-documents',
    TRUE,
    10485760, -- 10 MB limit for official PDFs and documents
    ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  )
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read policies for institutional buckets
CREATE POLICY "Public can read college-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'college-media');

CREATE POLICY "Public can read college-documents"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'college-documents');

-- Admin-only upload, update, and delete policies
CREATE POLICY "Authorized admins can upload to college-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'college-media'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator'])
  );

CREATE POLICY "Authorized admins can update college-media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'college-media'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator'])
  );

CREATE POLICY "Authorized admins can delete from college-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'college-media'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor'])
  );

CREATE POLICY "Authorized admins can upload to college-documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'college-documents'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator'])
  );

CREATE POLICY "Authorized admins can update college-documents"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'college-documents'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'faculty_coordinator'])
  );

CREATE POLICY "Authorized admins can delete from college-documents"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'college-documents'
    AND public.has_admin_role(ARRAY['super_admin', 'admin', 'editor'])
  );
