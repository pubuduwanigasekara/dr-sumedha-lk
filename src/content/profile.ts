import type { Profile } from "./types";

/**
 * SINGLE SOURCE OF TRUTH for drsumedha site content.
 *
 * Rules:
 *  - Never invent facts, years, links or quotes.
 *  - Anything unknown is a `Flag` ({ status: "TO_FILL" | "CONFIRM" }) and is not rendered.
 *  - Entity naming is fixed: full "Dr. (Mrs.) J. Sumedha Jayaweera", short "Dr. Sumedha Jayaweera".
 *  - Do NOT add marital status, personal phone numbers or personal emails without approval.
 *
 * `npm run check:content` lists every open TO_FILL / CONFIRM item.
 */

const FULL_NAME = "Dr. (Mrs.) J. Sumedha Jayaweera";
const SHORT_NAME = "Dr. Sumedha Jayaweera";

/** Production origin. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is chosen. */
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const profile: Profile = {
  site: {
    url: SITE_URL,
    domainFlag: {
      status: "TO_FILL",
      note: "Custom domain (e.g. drsumedha.lk). Set NEXT_PUBLIC_SITE_URL in Vercel.",
    },
    locale: "en-LK",
  },

  identity: {
    fullName: FULL_NAME,
    shortName: SHORT_NAME,
    alternateNames: ["J. Sumedha Jayaweera", "Sumedha Jayaweera", "Dr. J. Sumedha Jayaweera"],
    honorificPrefix: "Dr.",
    givenName: "Sumedha",
    familyName: "Jayaweera",
    citationName: "Jayaweera, J. S.",
    jobTitle: "Principal, Sirimavo Bandaranaike Vidyalaya",
    service: {
      name: "Sri Lanka Education Administrative Service",
      abbreviation: "SLEAS",
      grade: "Class I",
    },
    worksFor: {
      name: "Sirimavo Bandaranaike Vidyalaya",
      url: "https://www.sirimavo.lk",
      address: "Stanmore Crescent, Colombo 07, Sri Lanka",
      locality: "Colombo",
    },
    oneLiner:
      "An award-winning Sri Lankan school principal, education leader and researcher in the professional development of education leaders, with more than 30 years in teaching, teacher training and school leadership.",
    taglines: {
      default: "Leading schools. Developing leaders.",
      alternates: [
        "Educator · Principal · Researcher",
        "Building schools where teachers and leaders keep growing.",
      ],
    },
    photo: {
      alt: "Dr. Sumedha Jayaweera, smiling, seated at a desk in a crimson academic gown with gold facings and a ceremonial medallion, holding a pen.",
    },
    sameAs: [
      { label: "LinkedIn", url: { status: "TO_FILL", note: "LinkedIn profile URL" } },
      { label: "Google Scholar", url: { status: "TO_FILL", note: "Google Scholar profile URL" } },
      { label: "ResearchGate", url: { status: "TO_FILL", note: "ResearchGate profile URL" } },
      { label: "ORCID", url: { status: "TO_FILL", note: "ORCID iD URL" } },
    ],
  },

  contact: {
    // Two personal emails and a mobile number appear on the CV. None is published until approved.
    email: { status: "CONFIRM", note: "Which email (if any) may be public?" },
    phone: { status: "CONFIRM", note: "May the phone number be public? Default: no." },
    publish: { email: false, phone: false },
    official: {
      label: "Office of the Principal",
      address: [
        "Sirimavo Bandaranaike Vidyalaya",
        "Stanmore Crescent",
        "Colombo 07",
        "Sri Lanka",
      ],
      url: "https://www.sirimavo.lk",
    },
  },

  bio: {
    summary:
      "Dr. (Mrs.) J. Sumedha Jayaweera is Principal of Sirimavo Bandaranaike Vidyalaya, Colombo 07, and a Sri Lanka Education Administrative Service (SLEAS) Class I officer. Over more than 30 years she has worked as a teacher, provincial teacher trainer and school leader, and her doctoral research focuses on the professional development of principals and education administrators.",
    short:
      "Dr. (Mrs.) J. Sumedha Jayaweera is a Sri Lankan education leader and Principal of Sirimavo Bandaranaike Vidyalaya, Colombo 07. She is an SLEAS Class I officer with more than 30 years in teaching, teacher training and school leadership. She holds a PhD from the University of Kelaniya, and her research focuses on the professional development of principals and education administrators.",
    long: [
      "Dr. (Mrs.) J. Sumedha Jayaweera is Principal of Sirimavo Bandaranaike Vidyalaya, Colombo 07, and an officer of the Sri Lanka Education Administrative Service (SLEAS), Class I. Her career in education spans more than 30 years. She began as a trained graduate teacher, teaching Biology and Science in English and Sinhala medium for twelve years.",
      "She moved into school leadership in 2007 as Deputy Principal of D.S. Senanayake College. She then served as Principal of the Middle School at Royal College, Assistant Director of English at the Ministry of Education, and Deputy Principal of Thurstan College. From 2015 to 2023 she was Principal of St. Paul's Girls' School, Milagiriya, before taking up her current post in July 2023.",
      "Her doctoral and published research examines the continuing professional development of school principals and education administrators in Sri Lanka. She has published in international journals and with the National Institute of Education, and she is the author of two books in Sinhala, Pasala Viduhalpathiniyakage Asin (2018) and Nodutu Pasala (2021).",
      "Dr. Jayaweera has been a Provincial Teacher Trainer for English-medium Science in the Western Province since 2004. She is also a trainer for principals at the National Institute of Education, an International Validated Trainer for the British Council, and a visiting lecturer at the Postgraduate Institute of Management, University of Sri Jayewardenepura, and at Girne American University.",
      "As a British Council international coordinator she has led school partnerships with the United Kingdom, and she has taken part in professional programmes and conferences in the USA, India, Japan, Indonesia, Thailand and Malaysia.",
      "Her work has earned ten national and international awards, including the Ministry of Education's Best Principal Award (2019) and the World Education Congress Asian Education Leadership Award (2019). Beyond the classroom she is a school counselor and a leader in schools' sport: President of the Sri Lanka Schools' Handball, Squash and Badminton Associations, and a Silver Medalist Netball Umpire.",
    ],
    // [DRAFT — confirm with Dr. Sumedha] First-person note written for her approval.
    welcomeNote: {
      draft: true,
      paragraphs: [
        "Welcome. For more than thirty years I have worked in classrooms, in training rooms and in principals' offices, and one belief has stayed constant: schools grow when the people who lead and teach in them keep growing.",
        "This site brings together my work as a principal, researcher and trainer.",
      ],
    },
  },

  pillars: [
    {
      id: "leadership",
      title: "School leadership",
      summary:
        "Principal of Sirimavo Bandaranaike Vidyalaya and, before that, of St. Paul's Girls' School, Milagiriya. An SLEAS Class I officer who has held leadership roles at five Colombo schools.",
      href: "/about#career",
    },
    {
      id: "research",
      title: "Research & scholarship",
      summary:
        "PhD, University of Kelaniya. Published on the continuing professional development of school principals and education administrators.",
      href: "/research",
    },
    {
      id: "development",
      title: "Teacher & leader development",
      summary:
        "Provincial Teacher Trainer since 2004, trainer for principals at the National Institute of Education, and a British Council International Validated Trainer.",
      href: "/about#roles",
    },
    {
      id: "global",
      title: "Global education",
      summary:
        "British Council international coordinator, with programmes and conferences in the UK, USA, India, Japan, Indonesia, Thailand and Malaysia.",
      href: "/global",
    },
    {
      id: "wellbeing",
      title: "Student well-being & sport",
      summary:
        "School counselor; President of the Sri Lanka Schools' Handball, Squash and Badminton Associations; Silver Medalist Netball Umpire.",
      href: "/recognition#sport",
    },
  ],

  stats: [
    {
      value: "30+",
      label: "years in education",
      basis: "12 years as a graduate teacher before 2007 + school leadership from March 2007 to date. CONFIRM start year.",
    },
    {
      value: "5",
      label: "Colombo schools in leadership roles",
      basis: "D.S. Senanayake College, Royal College, Thurstan College, St. Paul's Girls' School, Sirimavo Bandaranaike Vidyalaya.",
    },
    {
      value: "10",
      label: "national & international awards",
      basis: "Count of `awards`.",
    },
    {
      value: "6 + 2",
      label: "research papers and books",
      basis: "5 international papers + 1 NIE paper; 2 Sinhala books.",
    },
  ],

  education: [
    {
      award: "Doctor of Philosophy (PhD)",
      institution: "University of Kelaniya",
      medium: "English",
      level: "doctorate",
      year: { status: "TO_FILL", note: "Year PhD was awarded" },
      thesisTitle: { status: "TO_FILL", note: "PhD thesis title" },
    },
    {
      award: "Master of Education (MEd, by thesis)",
      institution: "University of Colombo",
      medium: "English",
      level: "masters",
    },
    {
      award: "Postgraduate Diploma in Education",
      institution: "The Open University of Sri Lanka",
      honours: "Merit Pass",
      level: "postgraduate-diploma",
    },
    {
      award: "Postgraduate Diploma in Management",
      institution: "National Institute of Education, Sri Lanka",
      honours: "Merit Pass",
      level: "postgraduate-diploma",
    },
    {
      award: "Diploma in Science",
      institution: "National Institute of Education & University of Colombo",
      honours: "Merit Pass",
      level: "diploma",
    },
    {
      award: "Advanced English Diploma for Academic and Administration Purposes",
      institution: "University of Colombo",
      level: "diploma",
    },
    {
      award: "Diploma in Global Education",
      institution: "University of Colombo",
      medium: "English",
      level: "diploma",
    },
    {
      award: "Bachelor of Science (Zoology, Botany, Chemistry)",
      institution: { status: "TO_FILL", note: "BSc awarding university" },
      medium: "English",
      level: "bachelors",
      year: { status: "TO_FILL", note: "BSc year" },
    },
    {
      award: "Teacher Knowledge Test, Modules I, II and III (Band 3)",
      institution: "University of Cambridge, UK",
      level: "certificate",
    },
  ],

  professionalDevelopment: [
    {
      title: "Teacher Trainers' Training Programme (English Medium Science)",
      host: "Asian Institute of Technology (AIT) and RECSAM",
      place: "Bangkok, Thailand and Malaysia",
      country: "Thailand · Malaysia",
      sponsor: "Asian Development Bank",
      detail: "Three-month programme.",
    },
    {
      title: "Professional Development Training Programme for Educators",
      host: "Georgetown University",
      place: "Washington D.C.",
      country: "USA",
    },
  ],

  currentRoles: [
    {
      title: "Principal (SLEAS Class I)",
      organisation: "Sirimavo Bandaranaike Vidyalaya",
      location: "Colombo 07",
      start: "2023-07-11",
      end: "present",
    },
    {
      title: "Member, Board of Management",
      organisation: "National Education Research and Evaluation Centre (NEREC), University of Colombo",
    },
    {
      title: "Visiting Lecturer",
      organisation: "Postgraduate Institute of Management (PIM), University of Sri Jayewardenepura",
    },
    {
      title: "Visiting Lecturer and Research Supervisor",
      organisation: "Girne American University",
    },
    { title: "Member, Ethics Committee", organisation: "Lincoln University, Malaysia" },
    { title: "International Validated Trainer", organisation: "British Council" },
    { title: "Trainer for Principals", organisation: "National Institute of Education (NIE)" },
    {
      title: "Resource Person",
      organisation: "Ministry of Education, NIE, British Council and American Center",
    },
    {
      title: "Provincial Teacher Trainer (English Medium Science)",
      organisation: "Western Province",
      start: "2004-06-30",
      end: "present",
    },
    { title: "Counselor", organisation: "School children" },
  ],

  career: [
    {
      title: "Trained Graduate Teacher",
      organisation: "Government schools, Sri Lanka",
      durationNote: "12 years",
      detail: "Biology and Science in English and Sinhala medium.",
    },
    {
      title: "Provincial Teacher Trainer (English Medium Science)",
      organisation: "Western Province",
      start: "2004-06-30",
      end: "present",
    },
    {
      title: "Deputy Principal (SLEAS)",
      organisation: "D.S. Senanayake College",
      location: "Colombo 07",
      start: "2007-03-12",
      end: "2009-09-30",
    },
    {
      title: "Principal, Middle School (SLEAS)",
      organisation: "Royal College",
      location: "Colombo 07",
      start: "2009-10-01",
      end: "2011-09-27",
    },
    {
      title: "Assistant Director of English",
      organisation: "English and Foreign Language Branch, Ministry of Education",
      location: "Isurupaya, Battaramulla",
      start: "2011-09-28",
      end: "2012-03-30",
    },
    {
      title: "Deputy Principal (SLEAS)",
      organisation: "Thurstan College",
      location: "Colombo 07",
      start: "2012-04-01",
      end: "2015-04-22",
    },
    {
      title: "Principal (SLEAS Class I)",
      organisation: "St. Paul's Girls' School, Milagiriya",
      location: "Colombo 05",
      start: "2015-04-23",
      end: "2023-07-10",
    },
    {
      title: "Principal (SLEAS Class I)",
      organisation: "Sirimavo Bandaranaike Vidyalaya",
      location: "Colombo 07",
      start: "2023-07-11",
      end: "present",
    },
  ],

  awards: [
    { title: "Environmental Award", year: "2021/2022", issuer: "Central Environmental Authority, Sri Lanka", scope: "national" },
    { title: "Education Excellence Award for Mental Health & Well-being", year: "2021", issuer: "Ministry of AYUSH, India", scope: "international" },
    { title: "Women in Education Leadership Award", year: "2020", issuer: "World Education Congress", scope: "international", featured: true },
    { title: "Asian Education Leadership Award", year: "2019", issuer: "World Education Congress", scope: "international", featured: true },
    { title: "Sri Lanka Education Leadership Award", year: "2019", issuer: "World Education Congress", scope: "international" },
    { title: "Best Principal Award", year: "2019", issuer: "Ministry of Education, Sri Lanka", scope: "national", featured: true },
    { title: "Service Excellence Award", year: "2016/2017", issuer: "Rotary Club of Colombo", scope: "national" },
    { title: "International School Award", year: "2008", issuer: "British Council, UK", scope: "international" },
    { title: "International School Award", year: "2006", issuer: "British Council, UK", scope: "international" },
    { title: "“Highly Commended Model”, Zero Carbon City Model Competition", year: "2007", issuer: "British Council Sri Lanka", scope: "national" },
  ],

  books: [
    {
      titleSi: "පාසල විදුහල්පතිනියකගේ ඇසින්",
      titleRomanized: "Pasala Viduhalpathiniyakage Asin",
      year: 2018,
      isbn: "978-955-8122-15-0",
      inLanguage: "si",
      flags: [{ status: "CONFIRM", note: "Book 1 title: confirm Sinhala spelling, and romanization (CV: \"Pasala ViduhalPatiniyakage Asen\"; brief: \"Pasala Viduhalpathiniyakage Asin\")" }],
    },
    {
      titleSi: "නොදුටු පාසල",
      titleRomanized: "Nodutu Pasala",
      titleEn: "The Unseen School",
      year: 2021,
      isbn: "978-624-97174-0-4",
      inLanguage: "si",
    },
  ],

  papers: [
    {
      id: "aes-cpd-2022",
      title: "Professional Development of Education Administrative Service Officers in Sri Lanka",
      venue: "International Journal of Management and Economic Invention",
      venueType: "international-journal",
      issn: "2395-7220",
      volume: "8",
      issue: "12",
      date: "2022-12",
      doi: "10.47191/ijmei/v8i12.05",
      url: "https://www.rajournals.in",
    },
    {
      id: "nie-fundamentals-2021",
      title: "Fundamentals of Professional Development for Education Administrators: Evidence from Literature Review",
      venue: "National Institute of Education",
      venueType: "local-journal",
      publisher: "National Institute of Education",
      place: "Sri Lanka",
      date: "2021-10",
      flags: [{ status: "TO_FILL", note: "NIE journal/publication name, volume and pages" }],
    },
    {
      id: "aijbm-needfulness-2021",
      title: "The Needfulness of Continuing Professional Development for Education Administrators: A Systematic Literature Review",
      venue: "American International Journal of Business Management (AIJBM)",
      venueType: "international-journal",
      issn: "2379-106X",
      volume: "4",
      issue: "5",
      pages: "24–28",
      date: "2021-05",
      url: "https://www.aijbm.com",
    },
    {
      id: "ijhem-leaders-2021",
      title: "Significance of Professional Development of Education Leaders: Evidence from Literature Review",
      venue: "International Journal of Higher Education Management (IJHEM)",
      venueType: "international-journal",
      volume: "7",
      issue: "2",
      date: "2021-02",
    },
    {
      id: "ijirk-principals-2021",
      title: "Significance of Professional Development of School Principals: Evidence from Literature Review",
      venue: "International Journal of Innovative Research and Knowledge",
      venueType: "international-journal",
      issn: "2213-1356",
      volume: "6",
      issue: "1",
      date: "2021-01",
      url: "https://www.ijirk.com",
    },
    {
      id: "agba-bilingual-2016",
      title: "An Examination on the Success of Bilingual Science Teaching by Referring to its Context at Junior Secondary Level in Sri Lanka",
      venue: "Contemporary Issues in Global Business Research Across the Countries (monograph)",
      venueType: "monograph",
      publisher: "Academy for Global Business Advancement",
      place: "Solo, Indonesia",
      date: "2016",
    },
  ],

  researchAreas: [
    "Continuing professional development of education administrators",
    "Professional development of school principals",
    "Educational leadership",
    "Bilingual and English-medium science teaching",
    "Global education",
    "Student mental health and well-being",
    "Environmental education",
  ],

  britishCouncil: [
    { role: "International Coordinator, Global School Linking Programme", organisation: "British Council Sri Lanka" },
    { role: "Member, DFID Global School Partnership", organisation: "British Council" },
    { role: "Member, Global School Magazine Committee", organisation: "British Council Sri Lanka" },
    { role: "Member, Assessment Panel, International School Award", organisation: "British Council Sri Lanka", since: "2007" },
  ],

  programmes: [
    {
      title: "Provincial Teacher Trainer training, English Medium Science",
      host: "Asian Institute of Technology (AIT) and RECSAM",
      place: "Bangkok and Malaysia",
      country: "Thailand · Malaysia",
      sponsor: "Asian Development Bank",
      detail: "Three-month programme.",
    },
    {
      title: "Partner school visit as International Coordinator",
      host: "Wilstead Lower School",
      place: "Bedfordshire",
      country: "United Kingdom",
      sponsor: "British Council UK",
    },
    {
      title: "Partner school visit as International Coordinator",
      host: "Cedar Mount High School",
      place: "Manchester",
      country: "United Kingdom",
      sponsor: "British Council UK",
    },
    {
      title: "Professional Development Programme for Educators",
      host: "Georgetown University",
      place: "Washington D.C.",
      country: "USA",
      sponsor: "US Embassy",
    },
    {
      title: "44th Annual TESOL Convention & Exhibit",
      host: "TESOL",
      place: "Boston, Massachusetts",
      country: "USA",
      date: "2010-03-24",
      dateEnd: "2010-03-27",
      sponsor: "US Embassy",
    },
    {
      title: "ELTAI Conference presentation",
      host: "English Language Teachers' Association of India (ELTAI)",
      place: "India",
      country: "India",
      sponsor: "US Embassy",
      detail: "90-minute presentation: “The Students Learn Best with the Real Situation”.",
    },
    {
      title: "UN International Conference on Sustainability Education",
      host: "India Habitat Centre",
      place: "New Delhi",
      country: "India",
    },
    {
      title: "International Conference",
      host: "Academy for Global Business Advancement (AGBA)",
      place: "Solo",
      country: "Indonesia",
    },
    {
      title: "Visits to primary and secondary schools",
      host: "Schools in Osaka",
      place: "Osaka",
      country: "Japan",
    },
  ],

  memberships: [
    { role: "Member", organisation: "Sri Lanka Education Administrative Service Professionals' Association" },
    { role: "Member", organisation: "Sri Lanka English Language Teachers' Association (SELTA)" },
    { role: "Silver Medalist Umpire", organisation: "Sri Lanka Netball Federation", since: "1993" },
  ],

  sportsLeadership: [
    { role: "President", organisation: "Sri Lanka Schools' Handball Association" },
    { role: "Vice President", organisation: "Sri Lanka Schools' Sports Council" },
    { role: "President", organisation: "Sri Lanka Schools' Squash Association" },
    { role: "President", organisation: "Sri Lanka Schools' Badminton Association" },
    { role: "Vice President", organisation: "Sri Lanka Badminton Association" },
  ],

  faqs: [
    {
      q: "Who is Dr. Sumedha Jayaweera?",
      a: "Dr. Sumedha Jayaweera (Dr. (Mrs.) J. Sumedha Jayaweera) is a Sri Lankan school principal, education leader and researcher. She is Principal of Sirimavo Bandaranaike Vidyalaya, Colombo 07, an SLEAS Class I officer, and has more than 30 years of experience in teaching, teacher training and school leadership.",
    },
    {
      q: "Which school is Dr. Sumedha Jayaweera principal of?",
      a: "Dr. Sumedha Jayaweera has been Principal of Sirimavo Bandaranaike Vidyalaya, Stanmore Crescent, Colombo 07, since 11 July 2023. Before that she was Principal of St. Paul's Girls' School, Milagiriya, from 2015 to 2023, and Principal of the Middle School at Royal College, Colombo 07, from 2009 to 2011.",
    },
    {
      q: "What are Dr. Sumedha Jayaweera's research areas?",
      a: "Dr. Sumedha Jayaweera's research focuses on the continuing professional development of school principals and education administrators in Sri Lanka. She has also written on bilingual science teaching. Her papers have appeared in international journals and in a National Institute of Education publication, and she holds a PhD from the University of Kelaniya.",
    },
    {
      q: "Which awards has Dr. Sumedha Jayaweera received?",
      a: "Dr. Sumedha Jayaweera has received ten national and international awards. They include the Best Principal Award 2019 from Sri Lanka's Ministry of Education, the Asian Education Leadership Award 2019 and Women in Education Leadership Award 2020 from the World Education Congress, and British Council International School Awards in 2006 and 2008.",
    },
    {
      q: "Which books has Dr. Sumedha Jayaweera written?",
      a: "Dr. Sumedha Jayaweera has written two books in Sinhala: Pasala Viduhalpathiniyakage Asin, published in 2018 (ISBN 978-955-8122-15-0), and Nodutu Pasala, “The Unseen School”, published in 2021 (ISBN 978-624-97174-0-4). Full citations for both books are listed on the Research page of this website.",
    },
    {
      q: "What are Dr. Sumedha Jayaweera's qualifications?",
      a: "Dr. Sumedha Jayaweera holds a PhD from the University of Kelaniya and a Master of Education from the University of Colombo. She also holds postgraduate diplomas in Education from The Open University of Sri Lanka and in Management from the National Institute of Education, and a Bachelor of Science in Zoology, Botany and Chemistry.",
    },
    {
      q: "How can I invite Dr. Sumedha Jayaweera to speak or lead training?",
      a: "To invite Dr. Sumedha Jayaweera to speak, lead teacher or principal training, or contribute to an education programme, use the Contact page of this website. She is an International Validated Trainer for the British Council, a trainer for principals at the National Institute of Education, and a resource person for the Ministry of Education.",
    },
  ],

  openItems: [
    { status: "CONFIRM", note: "“30+ years”: start year of teaching career, to state the figure precisely." },
    { status: "TO_FILL", note: "Co-authors (if any) for each paper; DOIs/URLs for papers without one." },
    { status: "TO_FILL", note: "Years for international programmes (only TESOL 2010 is dated)." },
  ],
};

export const site = profile.site;
export const identity = profile.identity;
