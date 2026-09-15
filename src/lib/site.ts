/**
 * Every piece of event copy the site renders lives here.
 *
 * Sections import from this file rather than hard-coding strings, so the date,
 * venue, speaker line-up and FAQ can be corrected in one place without touching
 * layout or art direction.
 */

export const event = {
  name: "tecZ",
  full: "Technology Education Conclave",
  host: "Technodot Academy of R&D&I",
  /** Local wall-clock time. Also drives the countdown and the JSON-LD block. */
  startsAt: "2026-10-01T10:00:00",
  dateLabel: "01 October 2026",
  dayLabel: "Thursday",
  timeLabel: "10:00 AM onwards",
  venue: "Technodot Academy",
  city: "Kerala, India",
  phone: "+91 80862 99197",
  phoneHref: "tel:+918086299197",
  site: "techno.academy",
  hashtag: "#TECZ2026",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Why TecZ", href: "#why" },
  { label: "Experience", href: "#experience" },
  { label: "Speakers", href: "#speakers" },
  { label: "FAQ", href: "#faq" },
] as const;

/**
 * The Malayalam campaign lines from the deck's communications page. They are the
 * event's actual voice, and the reason the site does not read as generic.
 */
export const campaignLines = [
  { ml: "എന്തിനാ വെറുതെ പഠിക്കുന്നേ?", en: "When you can earn while learning" },
  { ml: "തല വര തെളിയും TecZ യിലൂടെ", en: "Your path gets clearer at TecZ" },
  { ml: "Career confusions ഉണ്ടോ?", en: "Come clear them at TecZ" },
  { ml: "ഭാവിയെ കുറിച്ച് ഭയം വേണ്ട", en: "Get clear. Get connected." },
] as const;

export const pillars = [
  {
    kicker: "01",
    title: "Real-world tech exposure",
    body: "Hands-on time with AI, cloud, cyber security, UI/UX and software engineering — the work itself, not a slide about the work.",
    tint: "magenta",
  },
  {
    kicker: "02",
    title: "High-paying career roadmaps",
    body: "Step-by-step routes into the roles teams are actually hiring for, and an honest read on what each one asks of you.",
    tint: "orange",
  },
  {
    kicker: "03",
    title: "Mentorship from IT leaders",
    body: "Face time with CTOs, senior engineers and AI specialists who answer the question you came with.",
    tint: "teal",
  },
  {
    kicker: "04",
    title: "Internships & placement pipelines",
    body: "Meet hiring partners, recruiters and placement teams building their next intake.",
    tint: "lime",
  },
  {
    kicker: "05",
    title: "Skill building beyond degrees",
    body: "No coding background needed. Plus Two, degree, engineering, BCA, BSc, BCom and BA students all start here.",
    tint: "periwinkle",
  },
] as const;

export const domains = [
  "Artificial Intelligence",
  "Software Development",
  "Cloud Computing",
  "Cyber Security",
  "UI/UX Design",
  "Data Analytics",
  "Digital Finance & Taxation",
  "Python Full Stack",
] as const;

export const audiences = [
  {
    title: "Mentors & tech advisors",
    body: "Tech leads and domain mentors who help you shape a roadmap you can actually follow.",
    tint: "purple",
  },
  {
    title: "Industry experts & leaders",
    body: "CTOs, senior engineers and startup founders, on what the work really looks like.",
    tint: "magenta",
  },
  {
    title: "EdTech pioneers",
    body: "The people rebuilding how technology is taught, and where AI fits into it.",
    tint: "teal",
  },
  {
    title: "Recruiters & placement teams",
    body: "Hiring teams and talent partners scouting the next intake — in the room, today.",
    tint: "orange",
  },
] as const;

/**
 * Speaker line-up — placeholder until the real one is confirmed.
 *
 * The names came from text baked into the original speaker PNGs. That text is
 * now live copy so it can be edited, translated and read aloud.
 *
 * `portrait` is optional on purpose. Those four PNGs held only two distinct
 * photographs between them (1 and 3 were byte-identical, 2 and 4 the same
 * shot), so repeating a face under four different names would have been a
 * small lie. Cards without a portrait render a monogram composition in the
 * same frame instead — add a `portrait` path and the photo takes over.
 */
export type Speaker = {
  name: string;
  role: string;
  org: string;
  tint: "magenta" | "orange" | "teal" | "lime";
  portrait?: string;
};

export const speakers: Speaker[] = [
  {
    name: "Jhon",
    role: "Founder & CEO",
    org: "Desgro International",
    tint: "magenta",
    portrait: "/images/speakers/portrait-a.png",
  },
  {
    name: "Sara",
    role: "Head of Engineering",
    org: "Northwind Labs",
    tint: "orange",
    portrait: "/images/speakers/portrait-b.png",
  },
  {
    name: "Arun",
    role: "Principal AI Engineer",
    org: "Kestrel Systems",
    tint: "teal",
  },
  {
    name: "Maya",
    role: "Director, Product Design",
    org: "Fieldnote Studio",
    tint: "lime",
  },
];

export const gains = [
  "Official participation certificate",
  "A step-by-step career roadmap",
  "Higher employability skills",
] as const;

export const faqs = [
  {
    q: "Who is TecZ designed for?",
    a: "Students and parents weighing what comes next. Plus Two, degree, engineering, BCA, BSc, BCom and BA students are all in scope — and parents are genuinely welcome, not merely tolerated.",
  },
  {
    q: "Do I need coding or tech experience to attend?",
    a: "No. TecZ is built for people deciding whether tech is for them at all. Everything starts from first principles.",
  },
  {
    q: "Are parents encouraged to come along?",
    a: "Yes. A large part of the day is aimed squarely at parents: what these careers pay, what they demand, and how to support a student through them.",
  },
  {
    q: "Will I get to speak with mentors directly?",
    a: "That is the core of the day. Mentors and industry professionals are there to be asked hard questions, one to one.",
  },
  {
    q: "How do I register?",
    a: "Use any Register button on this page. Registration is free, and your pass arrives as soon as you finish the form.",
  },
] as const;

export const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Facebook", href: "#" },
] as const;

export const contacts = [
  { label: "General", email: "hello@technodot.com" },
  { label: "Mentorship", email: "mentors@technodot.com" },
  { label: "Partnerships", email: "partners@technodot.com" },
] as const;
