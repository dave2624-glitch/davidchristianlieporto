/**
 * All portfolio copy lives here, typed, so sections stay purely presentational.
 * Facts are taken from the original site content and from the CV in /public.
 */

export type NavItem = { id: string; label: string };

export const navItems: readonly NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  intro: "Hello, I’m",
  // Non-breaking space keeps the ampersand attached to "business".
  headline: "Connecting communication, business\u00A0& innovation",
  summary:
    "A Communication Science student interested in strategic communication, business development, event management, and the practical application of AI.",
  facts: [
    { label: "Based in", value: "Semarang, Indonesia" },
    { label: "Education", value: "Universitas Dian Nuswantoro" },
    { label: "Field", value: "Communication Science" },
    { label: "Current status", value: "5th Semester" },
  ],
} as const;

export type Metric = {
  prefix?: string;
  value: string;
  unit?: string;
  label: string;
  source: string;
  href: string;
};

/** Measurable results, every figure taken from the CV. */
export const metrics: readonly Metric[] = [
  {
    value: "105",
    label: "participants at the AI Creative Lab workshop",
    source: "AI Creative Lab, SMAN 2 Semarang",
    href: "#ai-creative-lab",
  },
  {
    value: "16",
    label: "team members led",
    source: "AI Creative Lab",
    href: "#ai-creative-lab",
  },
  {
    prefix: "IDR",
    value: "1.5",
    unit: "M",
    label: "cash sponsorship secured after contacting 15 companies",
    source: "AI Creative Lab",
    href: "#ai-creative-lab",
  },
];

export const about = {
  lead:
    "I am a Communication Science student at Universitas Dian Nuswantoro with an interest in connecting communication strategies with business objectives.",
  body:
    "Through organizational projects, entrepreneurship, and professional experience, I have developed skills in leadership, business communication, stakeholder management, and strategic problem-solving. I enjoy working where ideas, people, and practical execution meet.",
  focusAreas: [
    "Strategic Communication",
    "Corporate Communication",
    "Business Development",
    "Public Relations",
    "Event Management",
    "AI Applications",
  ],
  traits: [
    "Creative Problem Solver",
    "Strategic Thinker",
    "Communicative",
    "Adaptable",
    "Business-Oriented",
    "Collaborative",
  ],
  facts: [
    { label: "Degree", value: "Bachelor of Communication Science, Universitas Dian Nuswantoro (UDINUS), Semarang" },
    { label: "Current status", value: "5th Semester" },
    { label: "GPA", value: "3.47" },
    { label: "Languages", value: "Indonesian (native), English (medium level), Mandarin (passive)" },
  ],
} as const;

export type Experience = {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  highlights: readonly string[];
  media?: readonly { label: string; href: string }[];
  tags: readonly string[];
};

/** Reverse-chronological by start date. */
export const experiences: readonly Experience[] = [
  {
    id: "ruaya-coffee",
    period: "December 2025 – Present",
    role: "Barista",
    company: "Ruaya Coffee",
    description:
      "Built hands-on experience in customer communication, daily operations, service quality, and collaborative work in a fast-paced coffee environment.",
    highlights: [
      "Served nearly 100 customers per weekend during the summer season.",
      "Managed cashier responsibilities from shift opening through closing, including cash reconciliation.",
      "Created content-planning ideas to support promotional communication.",
    ],
    tags: ["Customer Relations", "Operations", "Teamwork"],
  },
  {
    id: "satria-brand-award",
    period: "November 2026",
    role: "Surveyor, Satria Brand Award",
    company: "Universitas Dian Nuswantoro (UDINUS) × Suara Merdeka Network",
    description:
      "Collected respondent data in Wonosobo for the Satria Brand Award, a collaboration between UDINUS and Suara Merdeka Network, with a focus on accurate recording and verification in the field.",
    highlights: [
      "Surveyed 16 respondents in Wonosobo within one day.",
      "Recorded, compiled, and verified responses using Google Forms.",
      "Reported the results to UDINUS.",
    ],
    media: [
      {
        label: "Watch After Movie",
        href: "https://drive.google.com/file/d/1srkH_PIOmITMaWBR-86aasF0Vt2Dhwyh/view?usp=sharing",
      },
    ],
    tags: ["Data Collection", "Field Research", "Attention to Detail"],
  },
  {
    id: "banabite",
    period: "July 2025 – September 2025",
    role: "Owner & Business Manager",
    company: "Banabite",
    description:
      "Worked across business development and operational activities, translating ideas into products and managing the practical needs of a small business.",
    highlights: [
      "Managed operations, production, marketing, finance, and sales independently.",
      "Sold banana-based products through Instagram and word-of-mouth marketing.",
    ],
    tags: ["Entrepreneurship", "Business Development", "Execution"],
  },
  {
    id: "cheeseoria",
    period: "February 2025 – July 2025",
    role: "Owner & Business Manager",
    company: "Cheeseoria",
    description:
      "Managed an independent food business, developing practical experience in product planning, business operations, and day-to-day decision-making.",
    highlights: [
      "Generated more than IDR 1,000,000 in weekly net profit through product sales and customer-focused marketing.",
      "Reached customers through Instagram and word-of-mouth promotion.",
    ],
    tags: ["Business Operations", "Product Development", "Management"],
  },
];

export type Project = {
  id: string;
  number: string;
  category: string;
  title: string;
  localTitle?: string;
  meta?: string;
  role: string;
  description: string;
  figures?: readonly { value: string; label: string }[];
  details?: readonly string[];
  contribution: string;
  skills: readonly string[];
  /** Optional event documentation photos. Rendered above the project details. */
  images?: readonly { src: string; alt: string; width: number; height: number }[];
  /** Optional external news / media coverage links. */
  coverage?: readonly { outlet: string; format: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    id: "ai-creative-lab",
    number: "01",
    category: "Education · Artificial intelligence",
    title: "AI Creative Lab",
    meta: "4 November 2026 · SMAN 2 Semarang",
    role: "Project Leader & Speaker",
    images: [
      {
        src: "/images/ai-creative-lab-1.jpg",
        alt: "Group documentation with organizing committee and students at AI Creative Lab workshop in SMAN 2 Semarang",
        width: 1024,
        height: 682,
      },
      {
        src: "/images/ai-creative-lab-2.jpg",
        alt: "Certificate presentation during AI Creative Lab workshop at SMAN 2 Semarang",
        width: 1024,
        height: 682,
      },
      {
        src: "/images/ai-creative-lab-3.jpg",
        alt: "Closing certificate handover with guest speaker at AI Creative Lab workshop in SMAN 2 Semarang",
        width: 1024,
        height: 682,
      },
    ],
    description:
      "An educational workshop introducing students to responsible AI use, creative communication, prompting, fact-checking, privacy, and copyright.",
    figures: [
      { value: "105", label: "workshop participants" },
      { value: "16", label: "team members led" },
      { value: "7", label: "media publications" },
      { value: "IDR 1.5M", label: "cash sponsorship secured" },
    ],
    details: [
      "Managed project documentation, MoU coordination, sponsor communication, and internal task allocation during an approximately two-week preparation period.",
      "Contacted 15 prospective companies, presented collaboration proposals, and secured one cash sponsorship from PT Catur Manunggal Konstruksi, documented in the post-event report.",
    ],
    contribution:
      "Led a 16-member team and served as workshop speaker. Coordinated MoU and project documentation, managed sponsor communication, and allocated internal tasks during a two-week preparation period.",
    coverage: [
      {
        outlet: "Suara Merdeka",
        format: "Article",
        href: "https://www.suaramerdeka.com/pendidikan/0417870672/gelar-workshop-ai-creative-lab-mahasiswa-ilmu-komunikasi-udinus-dorong-kreativitas-lewat-teknologi-ai?page=1",
      },
      {
        outlet: "Smol.id",
        format: "Article",
        href: "https://www.smol.id/akademia/7117877324/105-siswa-sma-negeri-2-semarang-ikuti-pelatihan-kreatif-berbasis-ai",
      },
      {
        outlet: "TVKU",
        format: "Video",
        href: "https://youtu.be/Rtby5Dc2t7o?si=ns9p-mYLSmJn17NF",
      },
      {
        outlet: "Swara Dian",
        format: "Instagram",
        href: "https://www.instagram.com/p/Dfjqbpokkif/?img_index=2&rpxt=dGFvcmZ5dTY4NGFs",
      },
    ],
    skills: ["Leadership", "Workshop facilitation", "AI literacy", "Sponsorship"],
  },
  {
    id: "public-lecture-rs-telogorejo",
    number: "02",
    category: "Public relations · Knowledge sharing",
    title: "Public Lecture with RS Telogorejo",
    localTitle: "Koneksi Talk · Kuliah Umum / Open Class",
    meta: "December 2026 · Communication Science, UDINUS",
    role: "Event Moderator & Organizing Committee",
    images: [
      {
        src: "/images/koneksi-talk-1.jpg",
        alt: "Moderating Koneksi Talk public lecture with speaker from RS Telogorejo on stage",
        width: 1024,
        height: 576,
      },
      {
        src: "/images/koneksi-talk-2.jpg",
        alt: "Organizing committee and speakers group photo after Koneksi Talk public lecture",
        width: 1024,
        height: 576,
      },
      {
        src: "/images/koneksi-talk-3.jpg",
        alt: "Participants, speakers, and committee group photo at Koneksi Talk auditorium session",
        width: 1024,
        height: 576,
      },
    ],
    description:
      "A professional discussion exploring public relations in healthcare, international career opportunities, English communication, and professional readiness.",
    figures: [{ value: "63", label: "event participants" }],
    contribution:
      "Supported the event through moderation and coordination with speakers and the organizing team.",
    skills: ["Moderation", "Professional communication", "Coordination"],
  },
];

export type SkillGroup = { title: string; items: readonly string[] };

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Business Communication",
    items: ["Professional Communication", "Negotiation", "Stakeholder Relations", "Business Presentation"],
  },
  {
    title: "Strategic Communication",
    items: ["Corporate Communication", "Public Relations", "Communication Planning", "Strategic Thinking"],
  },
  {
    title: "Management",
    items: ["Leadership", "Event Management", "Team Coordination", "Project Management"],
  },
  {
    title: "Technology",
    items: ["AI Tools", "Prompt Engineering", "AI-Assisted Creative Development", "Digital Productivity"],
  },
];

export const tools = "Canva, Microsoft Word, Excel and PowerPoint, Google Workspace, ChatGPT, Gemini";

export const highlights = {
  label: "Leadership & initiative",
  statement: "Taking ideas from a plan to a room full of people",
  text: "Project leadership, workshop facilitation, entrepreneurship, and event execution.",
  items: [
    { title: "AI Creative Lab", text: "Project leadership and workshop speaker experience." },
    { title: "Entrepreneurship", text: "Founder and management experience across two small businesses." },
    { title: "Partnership Development", text: "Sponsorship outreach, pitching, and stakeholder communication." },
    { title: "Organizational Leadership", text: "Team coordination and responsibility across student-led projects." },
  ],
} as const;

export const contact = {
  lead: "Seeking professional opportunities to apply my skills, contribute to business growth, and develop my career.",
  cta: "Have a career opportunity for me?",
} as const;

export type Certification = {
  id: string;
  issuer: string;
  title: string;
  localTitle?: string;
  level?: string;
  issued: string;
  validUntil?: string;
  description: string;
  fileHref: string;
  fileName: string;
  verifyHref?: string;
  transcriptHref?: string;
};

export const certifications: readonly Certification[] = [
  {
    id: "ai-agent-for-data-analysis",
    issuer: "IBM SkillsBuild × Hacktiv8 Indonesia",
    title: "AI Agent for Data Analysis",
    localTitle: "IBM SkillsBuild University Education",
    level: "Final Score: 90.40",
    issued: "22 December 2026",
    description:
      "Completed the collaborative IBM SkillsBuild University Education and Hacktiv8 program covering data classification, AI agent development, workflow orchestration, and an end-to-end capstone prototype.",
    fileHref: "/certificates/ai-agent-for-data-analysis.pdf",
    fileName: "David-Christian-Lie-AI-Agent-for-Data-Analysis.pdf",
    transcriptHref: "/certificates/ai-agent-for-data-analysis-transcript.pdf",
  },
  {
    id: "getting-started-with-data",
    issuer: "IBM SkillsBuild",
    title: "Getting Started with Data",
    issued: "14 December 2026",
    description:
      "Completed the IBM SkillsBuild foundational data credential covering core data concepts, interpretation, and practical data literacy.",
    fileHref: "/certificates/getting-started-with-data.pdf",
    fileName: "David-Christian-Lie-Getting-Started-with-Data.pdf",
    verifyHref: "https://www.credly.com/badges/c6ab6db2-5e07-45c1-a2ce-c801e59f6cf5",
  },
  {
    id: "gemini-certified-student",
    issuer: "Google for Education",
    title: "Gemini Certified Student",
    localTitle: "Siswa Tersertifikasi Gemini",
    level: "University",
    issued: "6 December 2026",
    validUntil: "6 December 2029",
    description:
      "Demonstrated foundational knowledge, skills, and competencies required to use Google AI in an educational environment.",
    fileHref: "/certificates/gemini-certified-student.pdf",
    fileName: "David-Christian-Lie-Gemini-Certified-Student.pdf",
  },
];
