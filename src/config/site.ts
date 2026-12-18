export interface NavItem {
  key:
    | "home"
    | "about"
    | "academics"
    | "admissions"
    | "faculty"
    | "facilities"
    | "studentCorner"
    | "notices"
    | "events"
    | "gallery"
    | "contact";
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "academics", href: "/academics" },
  { key: "admissions", href: "/admissions" },
  { key: "faculty", href: "/faculty" },
  { key: "facilities", href: "/facilities" },
  { key: "studentCorner", href: "/student-corner" },
  { key: "notices", href: "/notices" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
];

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://svccapalitana.edu.in";

export const NOTICE_CATEGORIES = [
  { value: "general", labelEn: "General", labelGu: "સામાન્ય" },
  { value: "admission", labelEn: "Admission", labelGu: "પ્રવેશ" },
  { value: "examination", labelEn: "Examination", labelGu: "પરીક્ષા" },
  { value: "circular", labelEn: "Circular", labelGu: "પરિપત્ર" },
  { value: "scholarship", labelEn: "Scholarship", labelGu: "શિષ્યવૃત્તિ" },
  { value: "event", labelEn: "Event", labelGu: "કાર્યક્રમ" },
] as const;

export const EVENT_CATEGORIES = [
  { value: "academic", labelEn: "Academic", labelGu: "શૈક્ષણિક" },
  { value: "cultural", labelEn: "Cultural", labelGu: "સાંસ્કૃતિક" },
  { value: "sports", labelEn: "Sports", labelGu: "રમતગમત" },
  { value: "seminar", labelEn: "Seminar & Workshop", labelGu: "સેમિનાર" },
  { value: "nss", labelEn: "NSS & Community", labelGu: "NSS અને સેવા" },
  { value: "other", labelEn: "Other", labelGu: "અન્ય" },
] as const;

export const GALLERY_CATEGORIES = [
  { value: "campus", labelEn: "Campus", labelGu: "કેમ્પસ" },
  { value: "events", labelEn: "Events", labelGu: "કાર્યક્રમો" },
  { value: "academics", labelEn: "Academics", labelGu: "શૈક્ષણિક" },
  { value: "library", labelEn: "Library", labelGu: "પુસ્તકાલય" },
  { value: "sports", labelEn: "Sports", labelGu: "રમતગમત" },
  { value: "cultural", labelEn: "Cultural", labelGu: "સાંસ્કૃતિક" },
  { value: "other", labelEn: "Other", labelGu: "અન્ય" },
] as const;

export const RESOURCE_CATEGORIES = [
  { value: "syllabus", labelEn: "Syllabus", labelGu: "અભ્યાસક્રમ" },
  { value: "timetable", labelEn: "Timetable", labelGu: "સમયપત્રક" },
  { value: "study_material", labelEn: "Study Material", labelGu: "અભ્યાસ સામગ્રી" },
  { value: "form", labelEn: "Important Forms", labelGu: "મહત્વપૂર્ણ ફોર્મ" },
  { value: "exam_info", labelEn: "Examination Info", labelGu: "પરીક્ષા માહિતી" },
  { value: "result", labelEn: "Results & Links", labelGu: "પરિણામ લિંક્સ" },
  { value: "other", labelEn: "Other Resources", labelGu: "અન્ય" },
] as const;
