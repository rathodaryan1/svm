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

const nowIso = "2026-06-01T09:00:00.000Z";

export const FALLBACK_SETTINGS: WebsiteSettings = {
  id: "00000000-0000-0000-0000-000000000001",
  setting_key: "primary",
  college_name: "Swami Vivekanand College of Commerce and Arts",
  college_name_gu: "સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ",
  short_name: "SVCCA Palitana",
  tagline: "Character Building, Academic Excellence & Community Service",
  tagline_gu: "ચરિત્ર નિર્માણ, શૈક્ષણિક શ્રેષ્ઠતા અને સમાજ સેવા",
  location: "Palitana, Gujarat, India",
  location_gu: "પાલીતાણા, ગુજરાત, ભારત",
  logo_url: null,
  favicon_url: null,
  hero_title: "Nurturing Knowledge, Integrity, and Purposeful Leadership",
  hero_title_gu: "જ્ઞાન, નૈતિકતા અને સાર્થક નેતૃત્વનું ઘડતર",
  hero_subtitle:
    "An established higher education institution in Palitana dedicated to Commerce and Arts education. [Sample overview — update verified institutional copy via Admin Panel]",
  hero_subtitle_gu:
    "પાલીતાણામાં વાણિજ્ય અને વિનયન શિક્ષણ માટે સમર્પિત શૈક્ષણિક સંસ્થા. [નમૂનારૂપ વિગત — એડમિન પેનલથી અપડેટ કરો]",
  hero_image_url: "/images/campus-placeholder.svg",
  announcement_text:
    "Sample Announcement: Admission enquiry window is open for the upcoming academic session. Please verify official schedule with the college office.",
  announcement_text_gu:
    "નમૂનારૂપ જાહેરાત: આગામી શૈક્ષણિક સત્ર માટે પ્રવેશ પૂછપરછ શરૂ છે. સત્તાવાર તારીખો કાર્યાલયથી ચકાસો.",
  announcement_link: "/admissions",
  announcement_active: true,
  principal_name: "Principal Name [To Be Verified]",
  principal_name_gu: "આચાર્યશ્રીનું નામ [ચકાસણી બાકી]",
  principal_designation: "Principal (Placeholder — Update via Admin Panel)",
  principal_photo_url: "/images/principal-placeholder.svg",
  principal_message:
    "Welcome to Swami Vivekanand College of Commerce and Arts, Palitana. Guided by the ideals of Swami Vivekananda, our institution strives to cultivate disciplined inquiry, ethical citizenship, and academic growth among students from Palitana and surrounding regions. [Sample message — replace with official Principal message via Admin Panel.]",
  principal_message_gu:
    "સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ, પાલીતાણામાં આપનું સ્વાગત છે. સ્વામી વિવેકાનંદના આદર્શોથી પ્રેરિત થઈ અમારી સંસ્થા વિદ્યાર્થીઓમાં શિસ્ત, નૈતિકતા અને શૈક્ષણિક વિકાસ માટે સતત પ્રયત્નશીલ છે. [નમૂનારૂપ સંદેશ — એડમિન પેનલથી અપડેટ કરો.]",
  about_summary:
    "Swami Vivekanand College of Commerce and Arts, Palitana serves learners seeking undergraduate and foundational studies in Commerce and Humanities. [Sample institutional overview — update verified establishment year and governance details in Admin Settings.]",
  about_summary_gu:
    "સ્વામી વિવેકાનંદ કોલેજ ઓફ કોમર્સ એન્ડ આર્ટ્સ, પાલીતાણા વાણિજ્ય અને આર્ટ્સ પ્રવાહમાં ઉચ્ચ શિક્ષણ પ્રદાન કરે છે. [નમૂનારૂપ સંસ્થાકીય પરિચય — એડમિન પેનલથી અપડેટ કરો.]",
  history:
    "Institutional history placeholder: Document the founding year, trustees, milestones, and community contributions of the college in Palitana through the Website Settings module.",
  history_gu:
    "સંસ્થાનો ઇતિહાસ: એડમિન પેનલના વેબસાઇટ સેટિંગ્સ દ્વારા કોલેજની સ્થાપના, ટ્રસ્ટી મંડળ અને મુખ્ય સિદ્ધિઓ અહીં અપડેટ કરો.",
  vision:
    "To empower students of Palitana and neighbouring talukas with accessible, value-based higher education in Commerce and Arts.",
  vision_gu:
    "પાલીતાણા અને આસપાસના વિસ્તારના વિદ્યાર્થીઓને વાણિજ્ય અને આર્ટ્સમાં ગુણવત્તાયુક્ત અને મૂલ્યનિષ્ઠ ઉચ્ચ શિક્ષણ ઉપલબ્ધ કરાવવું.",
  mission:
    "To foster critical thinking, communication proficiency, social responsibility, and career readiness through supportive teaching and campus engagement.",
  mission_gu:
    "સહાયક અધ્યાપન અને શૈક્ષણિક પ્રવૃત્તિઓ દ્વારા વિદ્યાર્થીઓમાં વિવેચનાત્મક ચિંતન, કૌશલ્ય અને સામાજિક જવાબદારી વિકસાવવી.",
  objectives: [
    "Promote disciplined academic inquiry in Commerce and Humanities [Sample]",
    "Support first-generation and rural learners in Palitana region [Sample]",
    "Encourage cultural, NSS, and co-curricular participation [Sample]",
    "Maintain transparent and student-friendly academic administration [Sample]",
  ],
  management_info:
    "Managed by [Trust / Management Name — To Be Verified and Updated via Admin Panel].",
  management_info_gu:
    "[ટ્રસ્ટ / સંચાલક મંડળનું નામ — એડમિન પેનલથી અપડેટ કરો].",
  affiliation_note:
    "University affiliation, recognition, and statutory details: [To Be Verified & Updated via Admin Panel].",
  affiliation_note_gu:
    "યુનિવર્સિટી જોડાણ અને માન્યતા વિગતો: [એડમિન પેનલથી ચકાસીને અપડેટ કરો].",
  official_address:
    "Campus Address [Placeholder — Update via Admin Panel], Palitana, District Bhavnagar, Gujarat 364270, India",
  official_address_gu:
    "કેમ્પસ સરનામું [નમૂનારૂપ — એડમિન પેનલથી અપડેટ કરો], પાલીતાણા, જિ. ભાવનગર, ગુજરાત ૩૬૪૨૭૦, ભારત",
  phone: "+91 00000 00000 [Placeholder]",
  secondary_phone: "+91 00000 00001 [Placeholder]",
  email: "info@svccapalitana.edu.in [Placeholder]",
  admissions_email: "admissions@svccapalitana.edu.in [Placeholder]",
  office_hours: "Monday – Saturday: 08:00 AM – 02:30 PM (Verify via Admin)",
  office_hours_gu: "સોમવાર – શનિવાર: સવારે ૦૮:૦૦ થી બપોરે ૦૨:૩૦ સુધી",
  google_maps_embed_url:
    "https://www.google.com/maps?q=Palitana,Gujarat,India&output=embed",
  google_maps_link: "https://maps.google.com/?q=Palitana,Gujarat,India",
  admission_banner_title: "Admission Enquiries Open",
  admission_banner_title_gu: "પ્રવેશ પૂછપરછ શરૂ",
  admission_banner_text:
    "Submit an online admission enquiry to receive verified programme details, fee structure guidance, and counselling dates from the college office.",
  admission_banner_text_gu:
    "અભ્યાસક્રમની માહિતી અને પ્રવેશ માર્ગદર્શન મેળવવા માટે ઓનલાઈન પ્રવેશ પૂછપરછ ફોર્મ ભરો.",
  admissions_open: true,
  current_academic_year: "2026-27",
  seo_default_title:
    "Swami Vivekanand College of Commerce and Arts, Palitana",
  seo_default_description:
    "Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India.",
  seo_keywords:
    "Swami Vivekanand College Palitana, Commerce College Palitana, Arts College Palitana, Gujarat",
  og_image_url: "/images/campus-placeholder.svg",
  page_seo: {},
  created_at: nowIso,
  updated_at: nowIso,
};

export const FALLBACK_DEPARTMENTS: Department[] = [
  {
    id: "00000000-0000-0000-0000-000000000101",
    name: "Department of Commerce [Sample]",
    name_gu: "વાણિજ્ય વિભાગ [નમૂનારૂપ]",
    slug: "department-of-commerce",
    code: "COM",
    description:
      "Sample department record covering Accountancy, Business Management, Economics, and Financial Studies. Verify curriculum and faculty assignments via Admin Panel.",
    description_gu:
      "નામાના મૂળતત્વો, વ્યવસાય સંચાલન અને અર્થશાસ્ત્ર વિષયો માટેનો નમૂનારૂપ વિભાગ.",
    head_of_department: "HOD Name [To Be Verified]",
    email: null,
    image_url: null,
    display_order: 1,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    name: "Department of Arts & Humanities [Sample]",
    name_gu: "આર્ટ્સ અને હ્યુમેનિટીઝ વિભાગ [નમૂનારૂપ]",
    slug: "department-of-arts-humanities",
    code: "ART",
    description:
      "Sample department record covering Gujarati, English, History, Sociology, and Economics disciplines. Update exact subject combinations in Admin Panel.",
    description_gu:
      "ગુજરાતી, અંગ્રેજી, ઇતિહાસ અને સમાજશાસ્ત્ર વિષયો માટેનો નમૂનારૂપ વિભાગ.",
    head_of_department: "HOD Name [To Be Verified]",
    email: null,
    image_url: null,
    display_order: 2,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_COURSES: Course[] = [
  {
    id: "00000000-0000-0000-0000-000000000201",
    department_id: "00000000-0000-0000-0000-000000000101",
    title: "Bachelor of Commerce (B.Com) [Sample — Verify Availability]",
    title_gu: "બેચલર ઓફ કોમર્સ (B.Com) [નમૂનારૂપ]",
    slug: "bachelor-of-commerce-sample",
    code: "BCOM",
    level: "undergraduate",
    duration: "3 / 4 Years (NEP Structure — Verify)",
    duration_gu: "૩ / ૪ વર્ષ (NEP માળખું — ચકાસો)",
    intake_capacity: null,
    eligibility:
      "10+2 (HSC) Commerce or equivalent from a recognized board [To Be Verified]",
    eligibility_gu:
      "માન્ય બોર્ડમાંથી ધોરણ ૧૨ (વાણિજ્ય) અથવા સમકક્ષ પાસ [ચકાસણી બાકી]",
    description:
      "Sample programme entry for Commerce studies. Replace with verified subject specializations, credit structure, and university ordinances in the Admin Panel.",
    description_gu:
      "વાણિજ્ય અભ્યાસક્રમ માટે નમૂનારૂપ વિગત. એડમિન પેનલથી સત્તાવાર વિષયો અપડેટ કરો.",
    syllabus_url: null,
    is_featured: true,
    display_order: 1,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
    department: FALLBACK_DEPARTMENTS[0],
  },
  {
    id: "00000000-0000-0000-0000-000000000202",
    department_id: "00000000-0000-0000-0000-000000000102",
    title: "Bachelor of Arts (B.A.) [Sample — Verify Availability]",
    title_gu: "બેચલર ઓફ આર્ટ્સ (B.A.) [નમૂનારૂપ]",
    slug: "bachelor-of-arts-sample",
    code: "BA",
    level: "undergraduate",
    duration: "3 / 4 Years (NEP Structure — Verify)",
    duration_gu: "૩ / ૪ વર્ષ (NEP માળખું — ચકાસો)",
    intake_capacity: null,
    eligibility:
      "10+2 (HSC) Arts/Commerce/Science or equivalent from a recognized board [To Be Verified]",
    eligibility_gu:
      "માન્ય બોર્ડમાંથી ધોરણ ૧૨ પાસ અથવા સમકક્ષ [ચકાસણી બાકી]",
    description:
      "Sample programme entry for Arts and Humanities. Update verified principal subjects and elective combinations via the Admin Panel.",
    description_gu:
      "આર્ટ્સ અભ્યાસક્રમ માટે નમૂનારૂપ વિગત. એડમિન પેનલથી સત્તાવાર વિષયો અપડેટ કરો.",
    syllabus_url: null,
    is_featured: true,
    display_order: 2,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
    department: FALLBACK_DEPARTMENTS[1],
  },
];

export const FALLBACK_FACULTY: Faculty[] = [
  {
    id: "00000000-0000-0000-0000-000000000301",
    department_id: "00000000-0000-0000-0000-000000000101",
    full_name: "Faculty Member Name [Sample Placeholder 1]",
    full_name_gu: "અધ્યાપકનું નામ [નમૂનારૂપ ૧]",
    slug: "sample-faculty-commerce-1",
    designation: "Assistant Professor [Sample]",
    designation_gu: "મદદનીશ પ્રાધ્યાપક [નમૂનારૂપ]",
    qualification: "Qualification [To Be Verified]",
    specialization: "Commerce & Accountancy [Sample]",
    experience_years: null,
    email: null,
    phone: null,
    bio: "Placeholder faculty profile. Replace with verified faculty name, degree, experience, and photograph through the Admin Faculty module.",
    bio_gu:
      "નમૂનારૂપ અધ્યાપક પ્રોફાઇલ. એડમિન પેનલ દ્વારા ચકાસેલી વિગતો અપડેટ કરો.",
    photo_url: "/images/faculty-placeholder.svg",
    is_featured: true,
    display_order: 1,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
    department: FALLBACK_DEPARTMENTS[0],
  },
  {
    id: "00000000-0000-0000-0000-000000000302",
    department_id: "00000000-0000-0000-0000-000000000102",
    full_name: "Faculty Member Name [Sample Placeholder 2]",
    full_name_gu: "અધ્યાપકનું નામ [નમૂનારૂપ ૨]",
    slug: "sample-faculty-arts-1",
    designation: "Assistant Professor [Sample]",
    designation_gu: "મદદનીશ પ્રાધ્યાપક [નમૂનારૂપ]",
    qualification: "Qualification [To Be Verified]",
    specialization: "Humanities & Literature [Sample]",
    experience_years: null,
    email: null,
    phone: null,
    bio: "Placeholder faculty profile. Replace with verified faculty name, degree, experience, and photograph through the Admin Faculty module.",
    bio_gu:
      "નમૂનારૂપ અધ્યાપક પ્રોફાઇલ. એડમિન પેનલ દ્વારા ચકાસેલી વિગતો અપડેટ કરો.",
    photo_url: "/images/faculty-placeholder.svg",
    is_featured: true,
    display_order: 2,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
    department: FALLBACK_DEPARTMENTS[1],
  },
];

export const FALLBACK_FACILITIES: Facility[] = [
  {
    id: "00000000-0000-0000-0000-000000000401",
    name: "Central Library [Sample]",
    name_gu: "મધ્યસ્થ પુસ્તકાલય [નમૂનારૂપ]",
    slug: "central-library-sample",
    category: "library",
    summary:
      "Reading room and academic reference collection for Commerce and Arts students. [Verify exact book count and timings]",
    summary_gu:
      "વાણિજ્ય અને આર્ટ્સના વિદ્યાર્થીઓ માટે વાંચનાલય અને સંદર્ભ પુસ્તકોની સુવિધા.",
    description:
      "Placeholder description for the college library. Update verified seating capacity, reference journals, and borrowing rules in the Admin Panel.",
    description_gu:
      "કોલેજ પુસ્તકાલયની નમૂનારૂપ માહિતી. એડમિન પેનલથી સત્તાવાર વિગતો અપડેટ કરો.",
    image_url: "/images/library-placeholder.svg",
    highlights: [
      "Reading Room Access [Sample]",
      "Subject Textbooks & Reference Section [Sample]",
      "Newspapers & Periodicals [Sample]",
    ],
    display_order: 1,
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000402",
    name: "Computer Laboratory [Sample]",
    name_gu: "કોમ્પ્યુટર લેબોરેટરી [નમૂનારૂપ]",
    slug: "computer-laboratory-sample",
    category: "laboratory",
    summary:
      "Computing facility supporting practical coursework, accounting software, and digital literacy. [Verify lab capacity]",
    summary_gu:
      "પ્રેક્ટિકલ અભ્યાસ અને ડિજિટલ શિક્ષણ માટે કોમ્પ્યુટર લેબ સુવિધા.",
    description:
      "Placeholder description for the computer lab. Update verified workstation count and software environment in the Admin Panel.",
    description_gu: "કોમ્પ્યુટર લેબોરેટરીની નમૂનારૂપ માહિતી.",
    image_url: "/images/lab-placeholder.svg",
    highlights: [
      "Practical Computing Sessions [Sample]",
      "Academic Internet Access [Sample]",
    ],
    display_order: 2,
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000403",
    name: "Classrooms & Seminar Space [Sample]",
    name_gu: "વર્ગખંડો અને સેમિનાર હોલ [નમૂનારૂપ]",
    slug: "classrooms-seminar-sample",
    category: "classroom",
    summary:
      "Ventilated classrooms and seminar space for lectures, workshops, and student presentations.",
    summary_gu: "વ્યાખ્યાનો અને સેમિનાર માટે સુસજ્જ વર્ગખંડો.",
    description:
      "Placeholder description for classrooms and seminar facilities. Only publish verified specifications via Admin Panel.",
    description_gu: "વર્ગખંડો અંગેની નમૂનારૂપ માહિતી.",
    image_url: "/images/campus-placeholder.svg",
    highlights: [
      "Spacious Lecture Rooms [Sample]",
      "Audio-Visual Teaching Support [Sample]",
    ],
    display_order: 3,
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_NOTICES: Notice[] = [
  {
    id: "00000000-0000-0000-0000-000000000501",
    title: "Sample Notice: Admission Enquiry Process for Academic Session",
    title_gu: "નમૂનારૂપ સૂચના: નવા શૈક્ષણિક સત્ર માટે પ્રવેશ પૂછપરછ પ્રક્રિયા",
    slug: "sample-admission-enquiry-notice",
    category: "admission",
    summary:
      "Sample circular outlining required documents and office enquiry timings. Replace with official signed PDF notice.",
    summary_gu:
      "પ્રવેશ માટે જરૂરી દસ્તાવેજો અને કાર્યાલયના સમય અંગેની નમૂનારૂપ સૂચના.",
    content:
      "This is a sample notice record. Administrators can edit this notice, attach an official PDF circular, set expiry dates, and manage publication status from /admin/notices.",
    content_gu:
      "આ પ્રારંભિક સેટઅપ માટેની નમૂનારૂપ સૂચના છે. એડમિન પેનલ (/admin/notices) પરથી સત્તાવાર PDF અને વિગતો અપડેટ કરી શકાય છે.",
    attachment_url: null,
    attachment_name: null,
    is_pinned: true,
    is_featured: true,
    status: "published",
    published_at: "2026-06-10T09:00:00.000Z",
    expires_at: null,
    created_by: null,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000502",
    title: "Sample Circular: Academic Orientation & Timetable Schedule",
    title_gu: "નમૂનારૂપ પરિપત્ર: શૈક્ષણિક ઓરિએન્ટેશન અને સમયપત્રક",
    slug: "sample-orientation-timetable-notice",
    category: "circular",
    summary:
      "Placeholder circular for newly enrolled students. Update dates and attach official circular PDF.",
    summary_gu: "નવા વિદ્યાર્થીઓ માટે સમયપત્રક અંગેનો નમૂનારૂપ પરિપત્ર.",
    content:
      "Sample circular content. Upload verified timetable documents in the Student Corner and attach official PDFs here.",
    content_gu: "નમૂનારૂપ પરિપત્ર વિગત.",
    attachment_url: null,
    attachment_name: null,
    is_pinned: false,
    is_featured: true,
    status: "published",
    published_at: "2026-06-08T09:00:00.000Z",
    expires_at: null,
    created_by: null,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000503",
    title: "Sample Examination Notification: Internal Assessment Guidelines",
    title_gu: "નમૂનારૂપ પરીક્ષા સૂચના: આંતરિક મૂલ્યાંકન માર્ગદર્શિકા",
    slug: "sample-exam-assessment-notice",
    category: "examination",
    summary:
      "Sample examination notice placeholder. Replace with verified university/college exam notification.",
    summary_gu: "આંતરિક મૂલ્યાંકન પરીક્ષા અંગેની નમૂનારૂપ સૂચના.",
    content:
      "Placeholder examination guidelines. Always verify official examination schedules directly from the college notice board and university circulars.",
    content_gu: "પરીક્ષા અંગેની નમૂનારૂપ માર્ગદર્શિકા.",
    attachment_url: null,
    attachment_name: null,
    is_pinned: false,
    is_featured: false,
    status: "published",
    published_at: "2026-06-04T09:00:00.000Z",
    expires_at: null,
    created_by: null,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_EVENTS: CollegeEvent[] = [
  {
    id: "00000000-0000-0000-0000-000000000601",
    title: "Sample Event: Annual Orientation Programme",
    title_gu: "નમૂનારૂપ કાર્યક્રમ: વાર્ષિક ઓરિએન્ટેશન કાર્યક્રમ",
    slug: "sample-annual-orientation-programme",
    category: "academic",
    summary:
      "Placeholder upcoming academic event introducing campus departments, library resources, and student support services.",
    summary_gu:
      "વિદ્યાર્થીઓને વિભાગો, પુસ્તકાલય અને શૈક્ષણિક સુવિધાઓથી પરિચિત કરતો નમૂનારૂપ કાર્યક્રમ.",
    description:
      "Sample event description. Administrators can update event date, venue, cover photograph, and post-event gallery images from /admin/events.",
    description_gu:
      "નમૂનારૂપ કાર્યક્રમની વિગત. એડમિન પેનલથી તારીખ, સ્થળ અને ફોટા અપડેટ કરો.",
    venue: "College Seminar Hall [Sample]",
    venue_gu: "કોલેજ સેમિનાર હોલ [નમૂનારૂપ]",
    event_date: "2027-01-15T10:00:00.000Z",
    end_date: null,
    cover_image_url: "/images/campus-placeholder.svg",
    gallery_images: [],
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_by: null,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000602",
    title: "Sample Event: Swami Vivekananda Jayanti Commemoration",
    title_gu: "નમૂનારૂપ કાર્યક્રમ: સ્વામી વિવેકાનંદ જયંતિ ઉજવણી",
    slug: "sample-vivekananda-jayanti",
    category: "cultural",
    summary:
      "Sample past/annual institutional commemoration featuring student elocution and guest lectures.",
    summary_gu: "વક્તૃત્વ સ્પર્ધા અને પ્રેરણાદાયી વ્યાખ્યાન સાથેની નમૂનારૂપ ઉજવણી.",
    description:
      "Sample institutional event record. Replace with verified event photographs and summary via Admin Panel.",
    description_gu: "નમૂનારૂપ સાંસ્કૃતિક કાર્યક્રમની નોંધ.",
    venue: "Main Campus Courtyard [Sample]",
    venue_gu: "મુખ્ય કેમ્પસ પ્રાંગણ [નમૂનારૂપ]",
    event_date: "2026-01-12T09:30:00.000Z",
    end_date: null,
    cover_image_url: "/images/campus-placeholder.svg",
    gallery_images: [],
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_by: null,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_GALLERY: GalleryItem[] = [
  {
    id: "00000000-0000-0000-0000-000000000701",
    title: "Main Academic Building [Sample Visual]",
    title_gu: "મુખ્ય શૈક્ષણિક ભવન [નમૂનારૂપ]",
    category: "campus",
    caption:
      "Placeholder campus architecture visual — upload real campus photographs via Admin Gallery.",
    caption_gu: "નમૂનારૂપ કેમ્પસ ફોટો — એડમિન પેનલથી અસલ ફોટા અપલોડ કરો.",
    image_url: "/images/campus-placeholder.svg",
    event_id: null,
    is_featured: true,
    display_order: 1,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000702",
    title: "Library & Reading Room [Sample Visual]",
    title_gu: "પુસ્તકાલય અને વાંચનાલય [નમૂનારૂપ]",
    category: "library",
    caption:
      "Placeholder library visual — replace with verified campus library photography.",
    caption_gu: "નમૂનારૂપ પુસ્તકાલય ફોટો.",
    image_url: "/images/library-placeholder.svg",
    event_id: null,
    is_featured: true,
    display_order: 2,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000703",
    title: "Computer Laboratory [Sample Visual]",
    title_gu: "કોમ્પ્યુટર લેબ [નમૂનારૂપ]",
    category: "academics",
    caption:
      "Placeholder computer lab visual — replace with verified laboratory photography.",
    caption_gu: "નમૂનારૂપ કોમ્પ્યુટર લેબ ફોટો.",
    image_url: "/images/lab-placeholder.svg",
    event_id: null,
    is_featured: true,
    display_order: 3,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_RESOURCES: StudentResource[] = [
  {
    id: "00000000-0000-0000-0000-000000000801",
    department_id: null,
    course_id: null,
    title: "Sample B.Com Syllabus Structure [Placeholder]",
    title_gu: "B.Com અભ્યાસક્રમ માળખું [નમૂનારૂપ]",
    category: "syllabus",
    description:
      "Upload official university-prescribed syllabus PDF via Admin Student Resources.",
    description_gu: "એડમિન પેનલથી સત્તાવાર અભ્યાસક્રમ PDF અપલોડ કરો.",
    file_url: null,
    external_url: null,
    academic_year: "2026-27",
    semester: "Semester 1 & 2",
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000802",
    department_id: null,
    course_id: null,
    title: "Sample Class Timetable [Placeholder]",
    title_gu: "વર્ગ સમયપત્રક [નમૂનારૂપ]",
    category: "timetable",
    description:
      "Upload verified semester class timetable PDF via Admin Panel.",
    description_gu: "સત્ર મુજબનું સમયપત્રક PDF અહીં અપલોડ કરો.",
    file_url: null,
    external_url: null,
    academic_year: "2026-27",
    semester: "All Semesters",
    is_featured: true,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000803",
    department_id: null,
    course_id: null,
    title: "Sample Student Bonafide / Transfer Form [Placeholder]",
    title_gu: "વિદ્યાર્થી બોનાફાઇડ / ટ્રાન્સફર ફોર્મ [નમૂનારૂપ]",
    category: "form",
    description:
      "Upload official administrative request forms for student download.",
    description_gu: "વિદ્યાર્થીઓ માટે સત્તાવાર ફોર્મ PDF અહીં અપલોડ કરો.",
    file_url: null,
    external_url: null,
    academic_year: "2026-27",
    semester: "General",
    is_featured: false,
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_CALENDAR: AcademicCalendarEntry[] = [
  {
    id: "00000000-0000-0000-0000-000000000901",
    title: "Commencement of Odd Semester [Sample Date]",
    title_gu: "પ્રથમ સત્રની શરૂઆત [નમૂનારૂપ તારીખ]",
    description:
      "Placeholder academic calendar entry — verify exact dates per university academic calendar.",
    description_gu: "યુનિવર્સિટી કેલેન્ડર મુજબ સત્તાવાર તારીખ ચકાસો.",
    event_type: "academic",
    start_date: "2026-06-15",
    end_date: "2026-06-15",
    academic_year: "2026-27",
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000902",
    title: "Internal Assessment Window [Sample Date]",
    title_gu: "આંતરિક મૂલ્યાંકન પરીક્ષા [નમૂનારૂપ તારીખ]",
    description:
      "Placeholder internal exam window — update verified schedule in Admin Academic Calendar.",
    description_gu: "આંતરિક પરીક્ષાની નમૂનારૂપ તારીખ.",
    event_type: "exam",
    start_date: "2026-09-14",
    end_date: "2026-09-21",
    academic_year: "2026-27",
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000000903",
    title: "Diwali Vacation [Sample Date]",
    title_gu: "દિવાળી વેકેશન [નમૂનારૂપ તારીખ]",
    description:
      "Placeholder vacation schedule — verify official university notification.",
    description_gu:
      "સત્તાવાર પરિપત્ર મુજબ દિવાળી વેકેશનની તારીખો અપડેટ કરો.",
    event_type: "vacation",
    start_date: "2026-11-02",
    end_date: "2026-11-22",
    academic_year: "2026-27",
    status: "published",
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  },
];

export const FALLBACK_SOCIAL_LINKS: SocialLink[] = [
  {
    id: "00000000-0000-0000-0000-000000001001",
    platform: "Facebook",
    label: "Official Facebook Page [Update URL]",
    url: "https://facebook.com",
    icon_name: "facebook",
    display_order: 1,
    is_active: true,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000001002",
    platform: "Instagram",
    label: "Campus Instagram [Update URL]",
    url: "https://instagram.com",
    icon_name: "instagram",
    display_order: 2,
    is_active: true,
    created_at: nowIso,
    updated_at: nowIso,
  },
  {
    id: "00000000-0000-0000-0000-000000001003",
    platform: "YouTube",
    label: "Academic YouTube Channel [Update URL]",
    url: "https://youtube.com",
    icon_name: "youtube",
    display_order: 3,
    is_active: true,
    created_at: nowIso,
    updated_at: nowIso,
  },
];
