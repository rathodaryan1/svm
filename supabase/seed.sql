-- ============================================================================
-- SWAMI VIVEKANAND COLLEGE OF COMMERCE AND ARTS, PALITANA
-- Seed Data (Clearly Labelled Sample / Placeholder Records Only)
-- Replace all placeholder details through the Admin Panel before going live.
-- ============================================================================

-- 1. ROLES
INSERT INTO public.roles (name, display_name, description, permissions)
VALUES
  ('super_admin', 'Super Administrator', 'Full system control including user and role management, settings, and all content modules.', '["*"]'::jsonb),
  ('admin', 'College Administrator', 'Manage website settings, content modules, admissions, messages, and activity logs.', '["settings", "notices", "events", "courses", "departments", "faculty", "gallery", "admissions", "messages", "resources", "calendar", "files", "seo", "logs"]'::jsonb),
  ('editor', 'Content Editor', 'Create, edit, and publish notices, events, gallery, and academic information.', '["notices", "events", "courses", "departments", "faculty", "gallery", "resources", "calendar", "files"]'::jsonb),
  ('admissions_officer', 'Admissions Officer', 'View and process admission enquiries and contact messages.', '["admissions", "messages"]'::jsonb),
  ('faculty_coordinator', 'Faculty Coordinator', 'Manage departments, courses, faculty directory, study resources, and academic calendar.', '["departments", "courses", "faculty", "resources", "calendar", "files"]'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- 2. WEBSITE SETTINGS (Primary Institutional Profile)
INSERT INTO public.website_settings (
  setting_key,
  college_name,
  college_name_gu,
  short_name,
  tagline,
  tagline_gu,
  location,
  location_gu,
  hero_title,
  hero_title_gu,
  hero_subtitle,
  hero_subtitle_gu,
  hero_image_url,
  announcement_text,
  announcement_text_gu,
  announcement_link,
  announcement_active,
  principal_name,
  principal_name_gu,
  principal_designation,
  principal_photo_url,
  principal_message,
  principal_message_gu,
  about_summary,
  about_summary_gu,
  history,
  history_gu,
  vision,
  vision_gu,
  mission,
  mission_gu,
  objectives,
  management_info,
  management_info_gu,
  affiliation_note,
  affiliation_note_gu,
  official_address,
  official_address_gu,
  phone,
  secondary_phone,
  email,
  admissions_email,
  office_hours,
  office_hours_gu,
  google_maps_embed_url,
  google_maps_link,
  admission_banner_title,
  admission_banner_title_gu,
  admission_banner_text,
  admission_banner_text_gu,
  admissions_open,
  current_academic_year,
  seo_default_title,
  seo_default_description,
  seo_keywords
)
VALUES (
  'primary',
  'Swami Vivekanand College of Commerce and Arts',
  'સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ',
  'SVCCA Palitana',
  'Character Building, Academic Excellence & Community Service',
  'ચરિત્ર નિર્માણ, શૈક્ષણિક શ્રેષ્ઠતા અને સમાજ સેવા',
  'Palitana, Gujarat, India',
  'પાલીતાણા, ગુજરાત, ભારત',
  'Nurturing Knowledge, Integrity, and Purposeful Leadership',
  'જ્ઞાન, નૈતિકતા અને સાર્થક નેતૃત્વનું ઘડતર',
  'An established higher education institution in Palitana dedicated to Commerce and Arts education. [Institutional summary placeholder — update via Admin Panel]',
  'પાલીતાણામાં વાણિજ્ય અને વિનયન શિક્ષણ માટે સમર્પિત શૈક્ષણિક સંસ્થા. [નમૂનારૂપ વિગત — એડમિન પેનલથી અપડેટ કરો]',
  '/images/campus-placeholder.svg',
  'Sample Announcement: Admission enquiry window is open for the upcoming academic session. Please verify official schedule with the college office.',
  'નમૂનારૂપ જાહેરાત: આગામી શૈક્ષણિક સત્ર માટે પ્રવેશ પૂછપરછ શરૂ છે. કૃપા કરીને સત્તાવાર તારીખો કોલેજ કાર્યાલયથી ચકાસો.',
  '/admissions',
  TRUE,
  'Principal Name [To Be Verified]',
  'આચાર્યશ્રીનું નામ [ચકાસણી બાકી]',
  'Principal (Placeholder — Update via Admin Panel)',
  '/images/principal-placeholder.svg',
  'Welcome to Swami Vivekanand College of Commerce and Arts, Palitana. Guided by the ideals of Swami Vivekananda, our institution strives to cultivate disciplined inquiry, ethical citizenship, and academic growth among students from Palitana and surrounding regions. [Sample message — replace with official Principal message via Admin Panel.]',
  'સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ, પાલીતાણામાં આપનું સ્વાગત છે. સ્વામી વિવેકાનંદના આદર્શોથી પ્રેરિત થઈ અમારી સંસ્થા વિદ્યાર્થીઓમાં શિસ્ત, નૈતિકતા અને શૈક્ષણિક વિકાસ માટે સતત પ્રયત્નશીલ છે. [નમૂનારૂપ સંદેશ — એડમિન પેનલથી સત્તાવાર સંદેશ અપડેટ કરો.]',
  'Swami Vivekanand College of Commerce and Arts, Palitana serves learners seeking undergraduate and foundational studies in Commerce and Humanities. [Sample institutional overview — update verified establishment year and governance details in Admin Settings.]',
  'સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ, પાલીતાણા વાણિજ્ય અને આર્ટ્સ પ્રવાહમાં ઉચ્ચ શિક્ષણ પ્રદાન કરે છે. [નમૂનારૂપ સંસ્થાકીય પરિચય — એડમિન પેનલથી અપડેટ કરો.]',
  'Institutional history placeholder: Document the founding year, trustees, milestones, and community contributions of the college in Palitana through the Website Settings module.',
  'સંસ્થાનો ઇતિહાસ: એડમિન પેનલના વેબસાઇટ સેટિંગ્સ દ્વારા કોલેજની સ્થાપના, ટ્રસ્ટી મંડળ અને મુખ્ય સિદ્ધિઓ અહીં અપડેટ કરો.',
  'To empower students of Palitana and neighbouring talukas with accessible, value-based higher education in Commerce and Arts.',
  'પાલીતાણા અને આસપાસના વિસ્તારના વિદ્યાર્થીઓને વાણિજ્ય અને આર્ટ્સમાં ગુણવત્તાયુક્ત અને મૂલ્યનિષ્ઠ ઉચ્ચ શિક્ષણ ઉપલબ્ધ કરાવવું.',
  'To foster critical thinking, communication proficiency, social responsibility, and career readiness through supportive teaching and campus engagement.',
  'સહાયક અધ્યાપન અને શૈક્ષણિક પ્રવૃત્તિઓ દ્વારા વિદ્યાર્થીઓમાં વિવેચનાત્મક ચિંતન, કૌશલ્ય અને સામાજિક જવાબદારી વિકસાવવી.',
  '["Promote disciplined academic inquiry in Commerce and Humanities [Sample]", "Support first-generation and rural learners in Palitana region [Sample]", "Encourage cultural, NSS, and co-curricular participation [Sample]", "Maintain transparent and student-friendly academic administration [Sample]"]'::jsonb,
  'Managed by [Trust / Management Name — To Be Verified and Updated via Admin Panel].',
  '[ટ્રસ્ટ / સંચાલક મંડળનું નામ — એડમિન પેનલથી અપડેટ કરો].',
  'University affiliation, recognition, and statutory details: [To Be Verified & Updated via Admin Panel — do not assume unverified affiliation].',
  'યુનિવર્સિટી જોડાણ અને માન્યતા વિગતો: [એડમિન પેનલથી ચકાસીને અપડેટ કરો].',
  'Campus Address [Placeholder — Update via Admin Panel], Palitana, District Bhavnagar, Gujarat 364270, India',
  'કેમ્પસ સરનામું [નમૂનારૂપ — એડમિન પેનલથી અપડેટ કરો], પાલીતાણા, જિ. ભાવનગર, ગુજરાત ૩૬૪૨૭૦, ભારત',
  '+91 00000 00000 [Placeholder]',
  '+91 00000 00001 [Placeholder]',
  'info@svccapalitana.edu.in [Placeholder]',
  'admissions@svccapalitana.edu.in [Placeholder]',
  'Monday – Saturday: 08:00 AM – 02:30 PM (Verify via Admin)',
  'સોમવાર – શનિવાર: સવારે ૦૮:૦૦ થી બપોરે ૦૨:૩૦ સુધી',
  'https://www.google.com/maps?q=Palitana,Gujarat,India&output=embed',
  'https://maps.google.com/?q=Palitana,Gujarat,India',
  'Admission Enquiries Open',
  'પ્રવેશ પૂછપરછ શરૂ',
  'Submit an online admission enquiry to receive verified programme details, fee structure guidance, and counselling dates from the college office.',
  'અભ્યાસક્રમની માહિતી અને પ્રવેશ માર્ગદર્શન મેળવવા માટે ઓનલાઈન પ્રવેશ પૂછપરછ ફોર્મ ભરો.',
  TRUE,
  '2026-27',
  'Swami Vivekanand College of Commerce and Arts, Palitana',
  'Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India. Explore academics, admissions, faculty, student corner, and notices.',
  'Swami Vivekanand College Palitana, Commerce College Palitana, Arts College Palitana, Higher Education Bhavnagar Gujarat'
)
ON CONFLICT (setting_key) DO NOTHING;

-- 3. SOCIAL LINKS (Sample Placeholder Links)
INSERT INTO public.social_links (platform, label, url, icon_name, display_order, is_active)
VALUES
  ('Facebook', 'Official Facebook Page [Update URL]', 'https://facebook.com', 'facebook', 1, TRUE),
  ('Instagram', 'Campus Instagram [Update URL]', 'https://instagram.com', 'instagram', 2, TRUE),
  ('YouTube', 'Academic YouTube Channel [Update URL]', 'https://youtube.com', 'youtube', 3, TRUE);

-- 4. SAMPLE DEPARTMENTS
INSERT INTO public.departments (name, name_gu, slug, code, description, description_gu, head_of_department, display_order, status, published_at)
VALUES
  (
    'Department of Commerce [Sample]',
    'વાણિજ્ય વિભાગ [નમૂનારૂપ]',
    'department-of-commerce',
    'COM',
    'Sample department record covering Accountancy, Business Management, Economics, and Financial Studies. Verify curriculum and faculty assignments via Admin Panel.',
    'નામાના મૂળતત્વો, વ્યવસાય સંચાલન અને અર્થશાસ્ત્ર વિષયો માટેનો નમૂનારૂપ વિભાગ.',
    'HOD Name [To Be Verified]',
    1,
    'published',
    NOW()
  ),
  (
    'Department of Arts & Humanities [Sample]',
    'આર્ટ્સ અને હ્યુમેનિટીઝ વિભાગ [નમૂનારૂપ]',
    'department-of-arts-humanities',
    'ART',
    'Sample department record covering Gujarati, English, History, Sociology, and Economics disciplines. Update exact subject combinations in Admin Panel.',
    'ગુજરાતી, અંગ્રેજી, ઇતિહાસ અને સમાજશાસ્ત્ર વિષયો માટેનો નમૂનારૂપ વિભાગ.',
    'HOD Name [To Be Verified]',
    2,
    'published',
    NOW()
  )
ON CONFLICT (slug) DO NOTHING;

-- 5. SAMPLE COURSES (Clearly Labelled Placeholders)
INSERT INTO public.courses (department_id, title, title_gu, slug, code, level, duration, duration_gu, eligibility, eligibility_gu, description, description_gu, is_featured, display_order, status, published_at)
SELECT
  d.id,
  'Bachelor of Commerce (B.Com) [Sample — Verify Availability]',
  'બેચલર ઓફ કોમર્સ (B.Com) [નમૂનારૂપ]',
  'bachelor-of-commerce-sample',
  'BCOM',
  'undergraduate',
  '3 / 4 Years (NEP Structure — Verify)',
  '૩ / ૪ વર્ષ (NEP માળખું — ચકાસો)',
  '10+2 (HSC) Commerce or equivalent from a recognized board [To Be Verified]',
  'માન્ય બોર્ડમાંથી ધોરણ ૧૨ (વાણિજ્ય) અથવા સમકક્ષ પાસ [ચકાસણી બાકી]',
  'Sample programme entry for Commerce studies. Replace with verified subject specializations, credit structure, and university ordinances in the Admin Panel.',
  'વાણિજ્ય અભ્યાસક્રમ માટે નમૂનારૂપ વિગત. એડમિન પેનલથી સત્તાવાર વિષયો અને નિયમો અપડેટ કરો.',
  TRUE,
  1,
  'published',
  NOW()
FROM public.departments d WHERE d.slug = 'department-of-commerce'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.courses (department_id, title, title_gu, slug, code, level, duration, duration_gu, eligibility, eligibility_gu, description, description_gu, is_featured, display_order, status, published_at)
SELECT
  d.id,
  'Bachelor of Arts (B.A.) [Sample — Verify Availability]',
  'બેચલર ઓફ આર્ટ્સ (B.A.) [નમૂનારૂપ]',
  'bachelor-of-arts-sample',
  'BA',
  'undergraduate',
  '3 / 4 Years (NEP Structure — Verify)',
  '૩ / ૪ વર્ષ (NEP માળખું — ચકાસો)',
  '10+2 (HSC) Arts/Commerce/Science or equivalent from a recognized board [To Be Verified]',
  'માન્ય બોર્ડમાંથી ધોરણ ૧૨ પાસ અથવા સમકક્ષ [ચકાસણી બાકી]',
  'Sample programme entry for Arts and Humanities. Update verified principal subjects and elective combinations via the Admin Panel.',
  'આર્ટ્સ અભ્યાસક્રમ માટે નમૂનારૂપ વિગત. એડમિન પેનલથી સત્તાવાર વિષયો અપડેટ કરો.',
  TRUE,
  2,
  'published',
  NOW()
FROM public.departments d WHERE d.slug = 'department-of-arts-humanities'
ON CONFLICT (slug) DO NOTHING;

-- 6. SAMPLE FACULTY (Clearly Labelled Placeholders — Never Fabricated Credentials)
INSERT INTO public.faculty (department_id, full_name, full_name_gu, slug, designation, designation_gu, qualification, specialization, bio, bio_gu, photo_url, is_featured, display_order, status, published_at)
SELECT
  d.id,
  'Faculty Member Name [Sample Placeholder 1]',
  'અધ્યાપકનું નામ [નમૂનારૂપ ૧]',
  'sample-faculty-commerce-1',
  'Assistant Professor [Sample]',
  'મદદનીશ પ્રાધ્યાપક [નમૂનારૂપ]',
  'Qualification [To Be Verified]',
  'Commerce & Accountancy [Sample]',
  'Placeholder faculty profile. Replace with verified faculty name, degree, experience, and photograph through the Admin Faculty module.',
  'નમૂનારૂપ અધ્યાપક પ્રોફાઇલ. એડમિન પેનલ દ્વારા ચકાસેલી વિગતો અપડેટ કરો.',
  '/images/faculty-placeholder.svg',
  TRUE,
  1,
  'published',
  NOW()
FROM public.departments d WHERE d.slug = 'department-of-commerce'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.faculty (department_id, full_name, full_name_gu, slug, designation, designation_gu, qualification, specialization, bio, bio_gu, photo_url, is_featured, display_order, status, published_at)
SELECT
  d.id,
  'Faculty Member Name [Sample Placeholder 2]',
  'અધ્યાપકનું નામ [નમૂનારૂપ ૨]',
  'sample-faculty-arts-1',
  'Assistant Professor [Sample]',
  'મદદનીશ પ્રાધ્યાપક [નમૂનારૂપ]',
  'Qualification [To Be Verified]',
  'Humanities & Literature [Sample]',
  'Placeholder faculty profile. Replace with verified faculty name, degree, experience, and photograph through the Admin Faculty module.',
  'નમૂનારૂપ અધ્યાપક પ્રોફાઇલ. એડમિન પેનલ દ્વારા ચકાસેલી વિગતો અપડેટ કરો.',
  '/images/faculty-placeholder.svg',
  TRUE,
  2,
  'published',
  NOW()
FROM public.departments d WHERE d.slug = 'department-of-arts-humanities'
ON CONFLICT (slug) DO NOTHING;

-- 7. SAMPLE FACILITIES (Clearly Labelled Placeholders)
INSERT INTO public.facilities (name, name_gu, slug, category, summary, summary_gu, description, description_gu, image_url, highlights, display_order, is_featured, status, published_at)
VALUES
  (
    'Central Library [Sample]',
    'મધ્યસ્થ પુસ્તકાલય [નમૂનારૂપ]',
    'central-library-sample',
    'library',
    'Reading room and academic reference collection for Commerce and Arts students. [Verify exact book count and timings]',
    'વાણિજ્ય અને આર્ટ્સના વિદ્યાર્થીઓ માટે વાંચનાલય અને સંદર્ભ પુસ્તકોની સુવિધા.',
    'Placeholder description for the college library. Update verified seating capacity, reference journals, and borrowing rules in the Admin Panel.',
    'કોલેજ પુસ્તકાલયની નમૂનારૂપ માહિતી. એડમિન પેનલથી સત્તાવાર વિગતો અપડેટ કરો.',
    '/images/library-placeholder.svg',
    '["Reading Room Access [Sample]", "Subject Textbooks & Reference Section [Sample]", "Newspapers & Periodicals [Sample]"]'::jsonb,
    1,
    TRUE,
    'published',
    NOW()
  ),
  (
    'Computer Laboratory [Sample]',
    'કોમ્પ્યુટર લેબોરેટરી [નમૂનારૂપ]',
    'computer-laboratory-sample',
    'laboratory',
    'Computing facility supporting practical coursework, accounting software, and digital literacy. [Verify lab capacity]',
    'પ્રેક્ટિકલ અભ્યાસ અને ડિજિટલ શિક્ષણ માટે કોમ્પ્યુટર લેબ સુવિધા.',
    'Placeholder description for the computer lab. Update verified workstation count and software environment in the Admin Panel.',
    'કોમ્પ્યુટર લેબોરેટરીની નમૂનારૂપ માહિતી.',
    '/images/lab-placeholder.svg',
    '["Practical Computing Sessions [Sample]", "Academic Internet Access [Sample]"]'::jsonb,
    2,
    TRUE,
    'published',
    NOW()
  ),
  (
    'Classrooms & Seminar Space [Sample]',
    'વર્ગખંડો અને સેમિનાર હોલ [નમૂનારૂપ]',
    'classrooms-seminar-sample',
    'classroom',
    'Ventilated classrooms and seminar space for lectures, workshops, and student presentations.',
    'વ્યાખ્યાનો અને સેમિનાર માટે સુસજ્જ વર્ગખંડો.',
    'Placeholder description for classrooms and seminar facilities. Only publish verified specifications via Admin Panel.',
    'વર્ગખંડો અંગેની નમૂનારૂપ માહિતી.',
    '/images/campus-placeholder.svg',
    '["Spacious Lecture Rooms [Sample]", "Audio-Visual Teaching Support [Sample]"]'::jsonb,
    3,
    TRUE,
    'published',
    NOW()
  ),
  (
    'Sports & Co-Curricular Facilities [Sample]',
    'રમતગમત અને સહ-અભ્યાસિક સુવિધાઓ [નમૂનારૂપ]',
    'sports-facilities-sample',
    'sports',
    'Support for indoor/outdoor sports, NSS activities, and cultural development. [Verify available grounds/equipment]',
    'રમતગમત, એન.એસ.એસ. અને સાંસ્કૃતિક પ્રવૃત્તિઓ માટેની સુવિધા.',
    'Placeholder description for sports and student activities. Update confirmed sports facilities via Admin Panel.',
    'રમતગમત સુવિધાઓની નમૂનારૂપ માહિતી.',
    '/images/campus-placeholder.svg',
    '["Annual Sports Participation [Sample]", "NSS & Cultural Engagement [Sample]"]'::jsonb,
    4,
    TRUE,
    'published',
    NOW()
  )
ON CONFLICT (slug) DO NOTHING;

-- 8. SAMPLE NOTICES
INSERT INTO public.notices (title, title_gu, slug, category, summary, summary_gu, content, content_gu, is_pinned, is_featured, status, published_at)
VALUES
  (
    'Sample Notice: Admission Enquiry Process for Academic Session',
    'નમૂનારૂપ સૂચના: નવા શૈક્ષણિક સત્ર માટે પ્રવેશ પૂછપરછ પ્રક્રિયા',
    'sample-admission-enquiry-notice',
    'admission',
    'Sample circular outlining required documents and office enquiry timings. Replace with official signed PDF notice.',
    'પ્રવેશ માટે જરૂરી દસ્તાવેજો અને કાર્યાલયના સમય અંગેની નમૂનારૂપ સૂચના.',
    'This is a sample notice record created during initial setup. Administrators can edit this notice, attach an official PDF circular, set expiry dates, and manage publication status from /admin/notices.',
    'આ પ્રારંભિક સેટઅપ માટેની નમૂનારૂપ સૂચના છે. એડમિન પેનલ (/admin/notices) પરથી સત્તાવાર PDF અને વિગતો અપડેટ કરી શકાય છે.',
    TRUE,
    TRUE,
    'published',
    NOW()
  ),
  (
    'Sample Circular: Academic Orientation & Timetable Schedule',
    'નમૂનારૂપ પરિપત્ર: શૈક્ષણિક ઓરિએન્ટેશન અને સમયપત્રક',
    'sample-orientation-timetable-notice',
    'circular',
    'Placeholder circular for newly enrolled students. Update dates and attach official circular PDF.',
    'નવા વિદ્યાર્થીઓ માટે સમયપત્રક અંગેનો નમૂનારૂપ પરિપત્ર.',
    'Sample circular content. Upload verified timetable documents in the Student Corner and attach official PDFs here.',
    'નમૂનારૂપ પરિપત્ર વિગત.',
    FALSE,
    TRUE,
    'published',
    NOW() - INTERVAL '2 days'
  ),
  (
    'Sample Examination Notification: Internal Assessment Guidelines',
    'નમૂનારૂપ પરીક્ષા સૂચના: આંતરિક મૂલ્યાંકન માર્ગદર્શિકા',
    'sample-exam-assessment-notice',
    'examination',
    'Sample examination notice placeholder. Replace with verified university/college exam notification.',
    'આંતરિક મૂલ્યાંકન પરીક્ષા અંગેની નમૂનારૂપ સૂચના.',
    'Placeholder examination guidelines. Always verify official examination schedules directly from the college notice board and university circulars.',
    'પરીક્ષા અંગેની નમૂનારૂપ માર્ગદર્શિકા.',
    FALSE,
    FALSE,
    'published',
    NOW() - INTERVAL '5 days'
  )
ON CONFLICT (slug) DO NOTHING;

-- 9. SAMPLE EVENTS
INSERT INTO public.events (title, title_gu, slug, category, summary, summary_gu, description, description_gu, venue, venue_gu, event_date, cover_image_url, is_featured, status, published_at)
VALUES
  (
    'Sample Event: Annual Orientation Programme',
    'નમૂનારૂપ કાર્યક્રમ: વાર્ષિક ઓરિએન્ટેશન કાર્યક્રમ',
    'sample-annual-orientation-programme',
    'academic',
    'Placeholder upcoming academic event introducing campus departments, library resources, and student support services.',
    'વિદ્યાર્થીઓને વિભાગો, પુસ્તકાલય અને શૈક્ષણિક સુવિધાઓથી પરિચિત કરતો નમૂનારૂપ કાર્યક્રમ.',
    'Sample event description. Administrators can update event date, venue, cover photograph, and post-event gallery images from /admin/events.',
    'નમૂનારૂપ કાર્યક્રમની વિગત. એડમિન પેનલથી તારીખ, સ્થળ અને ફોટા અપડેટ કરો.',
    'College Seminar Hall [Sample]',
    'કોલેજ સેમિનાર હોલ [નમૂનારૂપ]',
    NOW() + INTERVAL '21 days',
    '/images/campus-placeholder.svg',
    TRUE,
    'published',
    NOW()
  ),
  (
    'Sample Event: Swami Vivekananda Jayanti Commemoration',
    'નમૂનારૂપ કાર્યક્રમ: સ્વામી વિવેકાનંદ જયંતિ ઉજવણી',
    'sample-vivekananda-jayanti',
    'cultural',
    'Sample past/annual institutional commemoration featuring student elocution and guest lectures.',
    'વક્તૃત્વ સ્પર્ધા અને પ્રેરણાદાયી વ્યાખ્યાન સાથેની નમૂનારૂપ ઉજવણી.',
    'Sample institutional event record. Replace with verified event photographs and summary via Admin Panel.',
    'નમૂનારૂપ સાંસ્કૃતિક કાર્યક્રમની નોંધ.',
    'Main Campus Courtyard [Sample]',
    'મુખ્ય કેમ્પસ પ્રાંગણ [નમૂનારૂપ]',
    NOW() - INTERVAL '45 days',
    '/images/campus-placeholder.svg',
    TRUE,
    'published',
    NOW() - INTERVAL '40 days'
  )
ON CONFLICT (slug) DO NOTHING;

-- 10. SAMPLE GALLERY
INSERT INTO public.gallery (title, title_gu, category, caption, caption_gu, image_url, is_featured, display_order, status, published_at)
VALUES
  (
    'Main Academic Building [Sample Visual]',
    'મુખ્ય શૈક્ષણિક ભવન [નમૂનારૂપ]',
    'campus',
    'Placeholder campus architecture visual — upload real campus photographs via Admin Gallery.',
    'નમૂનારૂપ કેમ્પસ ફોટો — એડમિન પેનલથી અસલ ફોટા અપલોડ કરો.',
    '/images/campus-placeholder.svg',
    TRUE,
    1,
    'published',
    NOW()
  ),
  (
    'Library & Reading Room [Sample Visual]',
    'પુસ્તકાલય અને વાંચનાલય [નમૂનારૂપ]',
    'library',
    'Placeholder library visual — replace with verified campus library photography.',
    'નમૂનારૂપ પુસ્તકાલય ફોટો.',
    '/images/library-placeholder.svg',
    TRUE,
    2,
    'published',
    NOW()
  ),
  (
    'Computer Laboratory [Sample Visual]',
    'કોમ્પ્યુટર લેબ [નમૂનારૂપ]',
    'academics',
    'Placeholder computer lab visual — replace with verified laboratory photography.',
    'નમૂનારૂપ કોમ્પ્યુટર લેબ ફોટો.',
    '/images/lab-placeholder.svg',
    TRUE,
    3,
    'published',
    NOW()
  );

-- 11. SAMPLE STUDENT RESOURCES
INSERT INTO public.resources (title, title_gu, category, description, description_gu, academic_year, semester, is_featured, status, published_at)
VALUES
  (
    'Sample B.Com Syllabus Structure [Placeholder]',
    'B.Com અભ્યાસક્રમ માળખું [નમૂનારૂપ]',
    'syllabus',
    'Upload official university-prescribed syllabus PDF via Admin Student Resources.',
    'એડમિન પેનલથી સત્તાવાર અભ્યાસક્રમ PDF અપલોડ કરો.',
    '2026-27',
    'Semester 1 & 2',
    TRUE,
    'published',
    NOW()
  ),
  (
    'Sample Class Timetable [Placeholder]',
    'વર્ગ સમયપત્રક [નમૂનારૂપ]',
    'timetable',
    'Upload verified semester class timetable PDF via Admin Panel.',
    'સત્ર મુજબનું સમયપત્રક PDF અહીં અપલોડ કરો.',
    '2026-27',
    'All Semesters',
    TRUE,
    'published',
    NOW()
  ),
  (
    'Sample Student Bonafide / Transfer Form [Placeholder]',
    'વિદ્યાર્થી બોનાફાઇડ / ટ્રાન્સફર ફોર્મ [નમૂનારૂપ]',
    'form',
    'Upload official administrative request forms for student download.',
    'વિદ્યાર્થીઓ માટે સત્તાવાર ફોર્મ PDF અહીં અપલોડ કરો.',
    '2026-27',
    'General',
    FALSE,
    'published',
    NOW()
  );

-- 12. SAMPLE ACADEMIC CALENDAR
INSERT INTO public.academic_calendar (title, title_gu, description, description_gu, event_type, start_date, end_date, academic_year, status, published_at)
VALUES
  (
    'Commencement of Odd Semester [Sample Date]',
    'પ્રથમ સત્રની શરૂઆત [નમૂનારૂપ તારીખ]',
    'Placeholder academic calendar entry — verify exact dates per university academic calendar.',
    'યુનિવર્સિટી કેલેન્ડર મુજબ સત્તાવાર તારીખ ચકાસો.',
    'academic',
    '2026-06-15',
    '2026-06-15',
    '2026-27',
    'published',
    NOW()
  ),
  (
    'Internal Assessment Window [Sample Date]',
    'આંતરિક મૂલ્યાંકન પરીક્ષા [નમૂનારૂપ તારીખ]',
    'Placeholder internal exam window — update verified schedule in Admin Academic Calendar.',
    'આંતરિક પરીક્ષાની નમૂનારૂપ તારીખ.',
    'exam',
    '2026-09-14',
    '2026-09-21',
    '2026-27',
    'published',
    NOW()
  ),
  (
    'Diwali Vacation [Sample Date]',
    'દિવાળી વેકેશન [નમૂનારૂપ તારીખ]',
    'Placeholder vacation schedule — verify official university notification.',
    'સત્તાવાર પરિપત્ર મુજબ દિવાળી વેકેશનની તારીખો અપડેટ કરો.',
    'vacation',
    '2026-11-02',
    '2026-11-22',
    '2026-27',
    'published',
    NOW()
  );
