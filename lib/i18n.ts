import {
  about as enAbout,
  certifications as enCertifications,
  contact as enContact,
  experiences as enExperiences,
  hero as enHero,
  highlights as enHighlights,
  metrics as enMetrics,
  projects as enProjects,
  skillGroups as enSkillGroups,
  tools as enTools,
} from "@/lib/content";
import { site } from "@/lib/site";

export type Language = "en" | "id" | "zh";

export const LANGUAGE_ORDER: readonly Language[] = ["en", "id", "zh"];

export type TranslationBundle = {
  nav: Record<"home" | "about" | "experience" | "projects" | "certifications" | "skills" | "contact", string>;
  ui: {
    exploreWork: string;
    viewCertificate: string;
    viewTranscript: string;
    downloadPdf: string;
    verifyBadge: string;
    issued: string;
    validUntil: string;
    tools: string;
    contribution: string;
    mediaCoverage: string;
    getInTouch: string;
    watchAfterMovie: string;
    previousProject: string;
    nextProject: string;
    focusAreasTitle: string;
    traitsTitle: string;
    linkedInLabel: string;
    whatsappLabel: string;
    footerTagline: string;
    skipToMain: string;
    switchLanguageAria: string;
    downloadCv: string;
  };
  sections: {
    about: { label: string; title: readonly [string, string] };
    experience: { label: string; title: readonly [string, string]; note: string };
    projects: { label: string; title: readonly [string, string]; note: string };
    certifications: { label: string; title: readonly [string, string]; note: string };
    skills: { label: string; title: readonly [string, string] };
    highlights: { label: string; title: readonly [string, string] };
    contact: { label: string; title: readonly [string, string] };
  };
  hero: {
    headline: string;
    summary: string;
    cardLocation: string;
    cardBadge: string;
    cardTitle: string;
    cardMeta: string;
  };
  metrics: readonly {
    prefix?: string;
    value: string;
    unit?: string;
    label: string;
    source: string;
    href: string;
  }[];
  about: {
    lead: string;
    body: string;
    focusAreas: readonly string[];
    traits: readonly string[];
    facts: readonly { label: string; value: string }[];
  };
  experiences: readonly {
    id: string;
    period: string;
    role: string;
    company: string;
    description: string;
    highlights: readonly string[];
    mediaLabel?: string;
    tags: readonly string[];
  }[];
  projects: readonly {
    id: string;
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
  }[];
  certifications: readonly {
    id: string;
    issuer: string;
    title: string;
    localTitle?: string;
    level?: string;
    issued: string;
    validUntil?: string;
    description: string;
  }[];
  skillGroups: readonly { title: string; items: readonly string[] }[];
  tools: string;
  highlights: {
    label: string;
    statement: string;
    text: string;
    items: readonly { title: string; text: string }[];
  };
  contact: {
    lead: string;
    cta: string;
  };
};

export const translations: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      certifications: "Certifications",
      skills: "Skills",
      contact: "Contact",
    },
    ui: {
      exploreWork: "Explore my work",
      viewCertificate: "View Certificate (PDF)",
      viewTranscript: "View Transcript (PDF)",
      downloadPdf: "Download PDF",
      verifyBadge: "Verify Badge",
      issued: "Issued",
      validUntil: "Valid until",
      tools: "Tools",
      contribution: "Contribution",
      mediaCoverage: "Media coverage",
      getInTouch: "Get in touch",
      watchAfterMovie: "Watch After Movie",
      previousProject: "Previous project",
      nextProject: "Next project",
      focusAreasTitle: "Focus areas",
      traitsTitle: "Strengths",
      linkedInLabel: "LinkedIn profile",
      whatsappLabel: "WhatsApp",
      footerTagline: site.tagline,
      skipToMain: "Skip to main content",
      switchLanguageAria: "Current language: English. Click to switch to Indonesian.",
      downloadCv: "Download CV",
    },
    sections: {
      about: { label: "About", title: ["Curious by nature,", "business-minded by practice"] },
      experience: {
        label: "Experience",
        title: ["Learning through", "doing the work"],
        note: "A mix of customer-facing work, entrepreneurship, and hands-on business operations.",
      },
      projects: {
        label: "Projects",
        title: ["Initiatives built", "from scratch"],
        note: "Events and programs where strategy, communication, and execution come together.",
      },
      certifications: {
        label: "Certifications",
        title: ["Verified training", "& credentials"],
        note: "Formal certifications reflecting applied AI literacy and continuous learning.",
      },
      skills: { label: "Capabilities", title: ["Skills shaped by", "real experience"] },
      highlights: { label: "Highlights", title: ["Experience that", "moves things forward"] },
      contact: { label: "Contact", title: ["Let’s create", "something meaningful"] },
    },
    hero: {
      headline: enHero.headline,
      summary: enHero.summary,
      cardLocation: "Semarang, Indonesia",
      cardBadge: "5th Semester · UDINUS",
      cardTitle: "Communication, Business & Innovation",
      cardMeta: "Bachelor of Communication Science · GPA 3.47",
    },
    metrics: enMetrics,
    about: enAbout,
    experiences: enExperiences.map((exp) => ({
      id: exp.id,
      period: exp.period,
      role: exp.role,
      company: exp.company,
      description: exp.description,
      highlights: exp.highlights,
      mediaLabel: exp.media?.[0]?.label,
      tags: exp.tags,
    })),
    projects: enProjects.map((p) => ({
      id: p.id,
      category: p.category,
      title: p.title,
      localTitle: p.localTitle,
      meta: p.meta,
      role: p.role,
      description: p.description,
      figures: p.figures,
      details: p.details,
      contribution: p.contribution,
      skills: p.skills,
    })),
    certifications: enCertifications.map((c) => ({
      id: c.id,
      issuer: c.issuer,
      title: c.title,
      localTitle: c.localTitle,
      level: c.level,
      issued: c.issued,
      validUntil: c.validUntil,
      description: c.description,
    })),
    skillGroups: enSkillGroups,
    tools: enTools,
    highlights: enHighlights,
    contact: enContact,
  },

  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      experience: "Pengalaman",
      projects: "Proyek",
      certifications: "Sertifikasi",
      skills: "Keahlian",
      contact: "Kontak",
    },
    ui: {
      exploreWork: "Lihat karya saya",
      viewCertificate: "Lihat Sertifikat (PDF)",
      viewTranscript: "Lihat Transkrip (PDF)",
      downloadPdf: "Unduh PDF",
      verifyBadge: "Verifikasi Lencana",
      issued: "Diterbitkan",
      validUntil: "Berlaku hingga",
      tools: "Perangkat",
      contribution: "Kontribusi",
      mediaCoverage: "Liputan media",
      getInTouch: "Hubungi saya",
      watchAfterMovie: "Tonton After Movie",
      previousProject: "Proyek sebelumnya",
      nextProject: "Proyek berikutnya",
      focusAreasTitle: "Area fokus",
      traitsTitle: "Keunggulan",
      linkedInLabel: "Profil LinkedIn",
      whatsappLabel: "WhatsApp",
      footerTagline: "Mahasiswa Ilmu Komunikasi · Komunikasi Strategis, Bisnis & Aplikasi AI",
      skipToMain: "Langsung ke konten utama",
      switchLanguageAria: "Bahasa saat ini: Indonesia. Klik untuk ganti ke Mandarin.",
      downloadCv: "Unduh CV",
    },
    sections: {
      about: { label: "Tentang", title: ["Kritis dalam berpikir,", "berorientasi bisnis dalam praktik"] },
      experience: {
        label: "Pengalaman",
        title: ["Belajar langsung", "lewat praktik nyata"],
        note: "Perpaduan pengalaman melayani pelanggan, kewirausahaan, dan operasional bisnis sehari-hari.",
      },
      projects: {
        label: "Proyek",
        title: ["Inisiatif yang dibangun", "dari nol"],
        note: "Acara dan program di mana strategi, komunikasi, dan eksekusi berjalan beriringan.",
      },
      certifications: {
        label: "Sertifikasi",
        title: ["Pelatihan terverifikasi", "& kredensial"],
        note: "Sertifikasi resmi yang mencerminkan literasi AI terapan dan pembelajaran berkelanjutan.",
      },
      skills: { label: "Kapabilitas", title: ["Keahlian yang terbentuk", "dari pengalaman nyata"] },
      highlights: { label: "Sorotan", title: ["Pengalaman yang", "mendorong dampak nyata"] },
      contact: { label: "Kontak", title: ["Mari ciptakan", "sesuatu yang bermakna"] },
    },
    hero: {
      headline: "Menghubungkan komunikasi, bisnis\u00A0& inovasi",
      summary:
        "Mahasiswa Ilmu Komunikasi yang berfokus pada komunikasi strategis, pengembangan bisnis, manajemen acara, dan penerapan praktis AI.",
      cardLocation: "Semarang, Indonesia",
      cardBadge: "Semester 5 · UDINUS",
      cardTitle: "Komunikasi, Bisnis & Inovasi",
      cardMeta: "S1 Ilmu Komunikasi · IPK 3.47",
    },
    metrics: [
      {
        value: "105",
        label: "peserta pada workshop AI Creative Lab",
        source: "AI Creative Lab, SMAN 2 Semarang",
        href: "#ai-creative-lab",
      },
      {
        value: "16",
        label: "anggota tim yang dipimpin",
        source: "AI Creative Lab",
        href: "#ai-creative-lab",
      },
      {
        prefix: "IDR",
        value: "1.5",
        unit: "M",
        label: "sponsorship tunai setelah menghubungi 15 perusahaan",
        source: "AI Creative Lab",
        href: "#ai-creative-lab",
      },
    ],
    about: {
      lead: "Saya mahasiswa Ilmu Komunikasi di Universitas Dian Nuswantoro yang tertarik menghubungkan strategi komunikasi dengan tujuan bisnis.",
      body: "Melalui proyek organisasi, kewirausahaan, dan pengalaman profesional, saya mengasah kepemimpinan, komunikasi bisnis, manajemen pemangku kepentingan, dan pemecahan masalah strategis. Saya senang bekerja di titik temu antara ide, manusia, dan eksekusi nyata.",
      focusAreas: [
        "Komunikasi Strategis",
        "Komunikasi Korporat",
        "Pengembangan Bisnis",
        "Hubungan Masyarakat (PR)",
        "Manajemen Acara",
        "Aplikasi AI",
      ],
      traits: [
        "Pemecah Masalah Kreatif",
        "Pemikir Strategis",
        "Komunikatif",
        "Adaptif",
        "Berorientasi Bisnis",
        "Kolaboratif",
      ],
      facts: [
        { label: "Pendidikan", value: "S1 Ilmu Komunikasi, Universitas Dian Nuswantoro (UDINUS), Semarang" },
        { label: "Status saat ini", value: "Semester 5" },
        { label: "IPK", value: "3.47" },
        { label: "Bahasa", value: "Indonesia (aktif), Inggris (menengah), Mandarin (pasif)" },
      ],
    },
    experiences: [
      {
        id: "ruaya-coffee",
        period: "Desember 2025 – Sekarang",
        role: "Barista",
        company: "Ruaya Coffee",
        description:
          "Membangun pengalaman langsung dalam komunikasi pelanggan, operasional harian, kualitas layanan, dan kerja sama tim di lingkungan kedai kopi yang dinamis.",
        highlights: [
          "Melayani hampir 100 pelanggan setiap akhir pekan selama musim liburan.",
          "Mengelola tanggung jawab kasir dari pembukaan hingga penutupan shift, termasuk rekonsiliasi kas.",
          "Menyusun ide perencanaan konten untuk mendukung komunikasi promosi.",
        ],
        tags: ["Hubungan Pelanggan", "Operasional", "Kerja Tim"],
      },
      {
        id: "satria-brand-award",
        period: "November 2026",
        role: "Surveyor, Satria Brand Award",
        company: "Universitas Dian Nuswantoro (UDINUS) × Suara Merdeka Network",
        description:
          "Mengumpulkan data responden di Wonosobo untuk Satria Brand Award, kolaborasi antara UDINUS dan Suara Merdeka Network, dengan fokus pada akurasi pencatatan dan verifikasi lapangan.",
        highlights: [
          "Mensurvei 16 responden di Wonosobo dalam satu hari.",
          "Mencatat, menyusun, dan memverifikasi jawaban menggunakan Google Forms.",
          "Melaporkan hasil survei kepada UDINUS.",
        ],
        mediaLabel: "Tonton After Movie",
        tags: ["Pengumpulan Data", "Riset Lapangan", "Ketelitian"],
      },
      {
        id: "banabite",
        period: "Juli 2025 – September 2025",
        role: "Pemilik & Manajer Bisnis",
        company: "Banabite",
        description:
          "Menjalankan pengembangan bisnis dan operasional, menerjemahkan ide menjadi produk serta mengelola kebutuhan praktis usaha kecil.",
        highlights: [
          "Mengelola operasional, produksi, pemasaran, keuangan, dan penjualan secara mandiri.",
          "Memasarkan produk olahan pisang melalui Instagram dan promosi dari mulut ke mulut.",
        ],
        tags: ["Kewirausahaan", "Pengembangan Bisnis", "Eksekusi"],
      },
      {
        id: "cheeseoria",
        period: "Februari 2025 – Juli 2025",
        role: "Pemilik & Manajer Bisnis",
        company: "Cheeseoria",
        description:
          "Mengelola usaha kuliner independen dan membangun pengalaman praktis dalam perencanaan produk, operasional bisnis, serta pengambilan keputusan harian.",
        highlights: [
          "Menghasilkan lebih dari Rp1.000.000 laba bersih mingguan melalui penjualan produk dan pemasaran berbasis pelanggan.",
          "Menjangkau pelanggan melalui Instagram dan promosi dari mulut ke mulut.",
        ],
        tags: ["Operasional Bisnis", "Pengembangan Produk", "Manajemen"],
      },
    ],
    projects: [
      {
        id: "ai-creative-lab",
        category: "Edukasi · Kecerdasan Buatan",
        title: "AI Creative Lab",
        meta: "4 November 2026 · SMAN 2 Semarang",
        role: "Ketua Proyek & Pembicara",
        description:
          "Workshop edukatif yang memperkenalkan penggunaan AI secara bertanggung jawab, komunikasi kreatif, prompting, verifikasi fakta, privasi, dan hak cipta.",
        figures: [
          { value: "105", label: "peserta workshop" },
          { value: "16", label: "anggota tim dipimpin" },
          { value: "7", label: "publikasi media" },
          { value: "IDR 1.5M", label: "sponsorship tunai" },
        ],
        details: [
          "Mengelola dokumentasi proyek, koordinasi MoU, komunikasi sponsor, dan pembagian tugas internal selama sekitar dua minggu persiapan.",
          "Menghubungi 15 calon perusahaan mitra, mempresentasikan proposal kerja sama, dan mengamankan sponsor tunai dari PT Catur Manunggal Konstruksi.",
        ],
        contribution:
          "Memimpin 16 anggota tim dan menjadi pembicara workshop. Mengoordinasikan MoU dan dokumentasi proyek, mengelola komunikasi sponsor, serta membagi tugas internal selama dua minggu persiapan.",
        skills: ["Kepemimpinan", "Fasilitasi Workshop", "Literasi AI", "Sponsorship"],
      },
      {
        id: "public-lecture-rs-telogorejo",
        category: "Hubungan Masyarakat · Berbagi Pengetahuan",
        title: "Kuliah Umum bersama RS Telogorejo",
        localTitle: "Koneksi Talk · Kuliah Umum / Open Class",
        meta: "Desember 2026 · Ilmu Komunikasi, UDINUS",
        role: "Moderator Acara & Panitia Penyelenggara",
        description:
          "Diskusi profesional yang membahas public relations di sektor kesehatan, peluang karier internasional, komunikasi bahasa Inggris, dan kesiapan profesional.",
        figures: [{ value: "63", label: "peserta acara" }],
        contribution:
          "Mendukung kesuksesan acara melalui peran moderator serta koordinasi dengan pembicara dan tim panitia.",
        skills: ["Moderasi", "Komunikasi Profesional", "Koordinasi"],
      },
    ],
    certifications: [
      {
        id: "ai-agent-for-data-analysis",
        issuer: "IBM SkillsBuild × Hacktiv8 Indonesia",
        title: "AI Agent for Data Analysis",
        localTitle: "IBM SkillsBuild University Education",
        level: "Skor Akhir: 90.40",
        issued: "22 Desember 2026",
        description:
          "Menyelesaikan program kolaborasi IBM SkillsBuild University Education dan Hacktiv8 yang mencakup klasifikasi data, pengembangan AI agent, orkestrasi alur kerja, serta prototipe proyek akhir end-to-end.",
      },
      {
        id: "getting-started-with-data",
        issuer: "IBM SkillsBuild",
        title: "Getting Started with Data",
        issued: "14 Desember 2026",
        description:
          "Menyelesaikan kredensial dasar IBM SkillsBuild yang mencakup konsep inti data, interpretasi, dan literasi data praktis.",
      },
      {
        id: "gemini-certified-student",
        issuer: "Google for Education",
        title: "Gemini Certified Student",
        localTitle: "Siswa Tersertifikasi Gemini",
        level: "Universitas",
        issued: "6 Desember 2026",
        validUntil: "6 Desember 2029",
        description:
          "Menunjukkan pengetahuan dasar, keterampilan, dan kompetensi dalam memanfaatkan Google AI di lingkungan pendidikan.",
      },
    ],
    skillGroups: [
      {
        title: "Komunikasi Bisnis",
        items: ["Komunikasi Profesional", "Negosiasi", "Relasi Pemangku Kepentingan", "Presentasi Bisnis"],
      },
      {
        title: "Komunikasi Strategis",
        items: ["Komunikasi Korporat", "Hubungan Masyarakat", "Perencanaan Komunikasi", "Berpikir Strategis"],
      },
      {
        title: "Manajemen",
        items: ["Kepemimpinan", "Manajemen Acara", "Koordinasi Tim", "Manajemen Proyek"],
      },
      {
        title: "Teknologi",
        items: ["Alat AI", "Prompt Engineering", "Pengembangan Kreatif Berbantuan AI", "Produktivitas Digital"],
      },
    ],
    tools: enTools,
    highlights: {
      label: "Kepemimpinan & inisiatif",
      statement: "Mengubah ide dari rencana menjadi aksi di depan banyak orang",
      text: "Kepemimpinan proyek, fasilitasi workshop, kewirausahaan, dan eksekusi acara.",
      items: [
        { title: "AI Creative Lab", text: "Pengalaman memimpin proyek dan menjadi pembicara workshop." },
        { title: "Kewirausahaan", text: "Pendiri dan pengelola dua usaha kecil secara mandiri." },
        { title: "Pengembangan Kemitraan", text: "Penjangkauan sponsor, pitching, dan komunikasi pemangku kepentingan." },
        { title: "Kepemimpinan Organisasi", text: "Koordinasi tim dan tanggung jawab dalam berbagai proyek mahasiswa." },
      ],
    },
    contact: {
      lead: "Mencari peluang profesional untuk menerapkan keahlian, berkontribusi pada pertumbuhan bisnis, dan mengembangkan karier saya.",
      cta: "Punya peluang karier untuk saya?",
    },
  },

  zh: {
    nav: {
      home: "首页",
      about: "关于我",
      experience: "经历",
      projects: "项目",
      certifications: "证书",
      skills: "技能",
      contact: "联系",
    },
    ui: {
      exploreWork: "浏览我的作品",
      viewCertificate: "查看证书 (PDF)",
      viewTranscript: "查看成绩单 (PDF)",
      downloadPdf: "下载 PDF",
      verifyBadge: "验证徽章",
      issued: "颁发日期",
      validUntil: "有效期至",
      tools: "常用工具",
      contribution: "主要贡献",
      mediaCoverage: "媒体报道",
      getInTouch: "联系我",
      watchAfterMovie: "观看回顾视频",
      previousProject: "上一个项目",
      nextProject: "下一个项目",
      focusAreasTitle: "专注领域",
      traitsTitle: "核心优势",
      linkedInLabel: "LinkedIn 主页",
      whatsappLabel: "WhatsApp",
      footerTagline: "传播学本科生 · 战略传播、商业发展与 AI 应用",
      skipToMain: "跳至主要内容",
      switchLanguageAria: "当前语言：中文。点击切换为英文。",
      downloadCv: "下载简历",
    },
    sections: {
      about: { label: "关于我", title: ["保持好奇与探索，", "以商业思维付诸实践"] },
      experience: {
        label: "经历",
        title: ["在真实实践中", "不断成长"],
        note: "融合客户服务、自主创业与一线商业运营的实战经历。",
      },
      projects: {
        label: "项目",
        title: ["从零打造的", "实践项目"],
        note: "将战略规划、沟通表达与落地执行结合的活动与项目。",
      },
      certifications: {
        label: "证书",
        title: ["权威培训与", "专业认证"],
        note: "体现 AI 实用素养与持续学习能力的官方认证。",
      },
      skills: { label: "能力", title: ["源自真实经历的", "核心技能"] },
      highlights: { label: "亮点", title: ["推动项目落地的", "关键经验"] },
      contact: { label: "联系", title: ["期待与您共创", "有价值的合作"] },
    },
    hero: {
      headline: "连接传播、商业\u00A0与创新",
      summary: "传播学专业学生，专注于战略传播、商业拓展、活动管理以及人工智能的实际应用。",
      cardLocation: "印度尼西亚 · 三宝垄",
      cardBadge: "大三（第5学期）· UDINUS",
      cardTitle: "传播、商业与创新",
      cardMeta: "传播学学士 · GPA 3.47",
    },
    metrics: [
      {
        value: "105",
        label: "名学生参与 AI Creative Lab 工作坊",
        source: "AI Creative Lab · SMAN 2 Semarang",
        href: "#ai-creative-lab",
      },
      {
        value: "16",
        label: "名团队成员由我统筹带领",
        source: "AI Creative Lab",
        href: "#ai-creative-lab",
      },
      {
        prefix: "IDR",
        value: "1.5",
        unit: "M",
        label: "联系 15 家企业后成功获得的现金赞助",
        source: "AI Creative Lab",
        href: "#ai-creative-lab",
      },
    ],
    about: {
      lead: "我是印尼迪安努斯万托罗大学（UDINUS）传播学专业学生，致力于将传播策略与商业目标紧密结合。",
      body: "通过校园项目、自主创业与职场实践，我培养了团队领导力、商务沟通、利益相关方管理及战略问题解决能力。我热衷于在创意、沟通与实际执行的交汇处创造价值。",
      focusAreas: ["战略传播", "企业传播", "商业拓展", "公共关系", "活动管理", "AI 应用"],
      traits: ["创意解决问题", "战略思维", "善于沟通", "适应力强", "商业导向", "团队协作"],
      facts: [
        { label: "学历", value: "传播学学士，迪安努斯万托罗大学（UDINUS），三宝垄" },
        { label: "当前年级", value: "第 5 学期" },
        { label: "GPA", value: "3.47" },
        { label: "语言能力", value: "印尼语（母语）、英语（中等流利）、中文（基础理解）" },
      ],
    },
    experiences: [
      {
        id: "ruaya-coffee",
        period: "2025年12月 – 至今",
        role: "咖啡师",
        company: "Ruaya Coffee",
        description: "在快节奏的咖啡门店环境中积累了客户沟通、日常运营、服务品质把控与团队协作的实战经验。",
        highlights: [
          "旺季期间每周末接待近 100 位顾客。",
          "负责从开店到闭店的收银工作及每日账目核对。",
          "协助策划促销传播的内容创意。",
        ],
        tags: ["客户关系", "门店运营", "团队协作"],
      },
      {
        id: "satria-brand-award",
        period: "2026年11月",
        role: "调研员 · Satria Brand Award",
        company: "UDINUS × Suara Merdeka Network",
        description: "赴沃诺索博（Wonosobo）参与 UDINUS 与 Suara Merdeka Network 合作的品牌奖实地调研，确保一线数据记录与核验准确无误。",
        highlights: [
          "一天内完成 16 位受访者的实地问卷访谈。",
          "使用 Google Forms 录入、整理并核验调研数据。",
          "向 UDINUS 汇报最终调研结果。",
        ],
        mediaLabel: "观看回顾视频",
        tags: ["数据采集", "实地调研", "严谨细致"],
      },
      {
        id: "banabite",
        period: "2025年7月 – 2025年9月",
        role: "创始人兼业务经理",
        company: "Banabite",
        description: "负责商业拓展与日常运营，将产品创意转化为实际商品，并独立统筹小型创业项目的各项运营需求。",
        highlights: [
          "独立管理运营、生产、营销、财务及销售全流程。",
          "通过 Instagram 与口碑传播推广香蕉制品。",
        ],
        tags: ["自主创业", "商业拓展", "落地执行"],
      },
      {
        id: "cheeseoria",
        period: "2025年2月 – 2025年7月",
        role: "创始人兼业务经理",
        company: "Cheeseoria",
        description: "独立经营食品创业项目，在产品规划、业务运营及日常决策方面积累了扎实经验。",
        highlights: [
          "通过产品销售与以客户为导向的营销，实现每周超过 1,000,000 印尼盾的净利润。",
          "借助 Instagram 与口碑推广触达目标客户。",
        ],
        tags: ["商业运营", "产品开发", "项目管理"],
      },
    ],
    projects: [
      {
        id: "ai-creative-lab",
        category: "教育 · 人工智能",
        title: "AI Creative Lab",
        meta: "2026年11月4日 · SMAN 2 Semarang",
        role: "项目负责人兼主讲人",
        description: "面向高中生的教育工作坊，介绍负责任地使用 AI、创意传播、提示词工程、事实核查、隐私保护与版权意识。",
        figures: [
          { value: "105", label: "名工作坊参与者" },
          { value: "16", label: "名团队成员" },
          { value: "7", label: "篇媒体报道" },
          { value: "IDR 1.5M", label: "现金赞助" },
        ],
        details: [
          "在约两周的筹备期内统筹项目文档、合作备忘录（MoU）、赞助商沟通及团队内部分工。",
          "联系 15 家潜在合作企业并进行方案宣讲，成功获得 PT Catur Manunggal Konstruksi 的现金赞助。",
        ],
        contribution:
          "带领 16 人团队并担任工作坊主讲人；在两周筹备期内统筹 MoU 与项目文档、负责赞助商沟通及团队内部分工。",
        skills: ["团队领导力", "工作坊主持", "AI 素养", "商业赞助"],
      },
      {
        id: "public-lecture-rs-telogorejo",
        category: "公共关系 · 知识分享",
        title: "RS Telogorejo 公开讲座",
        localTitle: "Koneksi Talk · 公开课",
        meta: "2026年12月 · UDINUS 传播学院",
        role: "活动主持人兼筹备组成员",
        description: "围绕医疗健康领域的公共关系、国际职业发展机会、英语沟通能力与职场准备度展开的专业交流活动。",
        figures: [{ value: "63", label: "名活动参与者" }],
        contribution: "担任活动主持人，并与主讲嘉宾及筹备团队密切协作保障活动顺利开展。",
        skills: ["活动主持", "专业沟通", "统筹协调"],
      },
    ],
    certifications: [
      {
        id: "ai-agent-for-data-analysis",
        issuer: "IBM SkillsBuild × Hacktiv8 Indonesia",
        title: "AI Agent for Data Analysis",
        localTitle: "IBM SkillsBuild University Education",
        level: "最终成绩：90.40",
        issued: "2026年12月22日",
        description:
          "完成 IBM SkillsBuild University Education 与 Hacktiv8 联合项目，涵盖数据分类、AI 智能体开发、工作流编排及端到端结业原型项目。",
      },
      {
        id: "getting-started-with-data",
        issuer: "IBM SkillsBuild",
        title: "Getting Started with Data",
        issued: "2026年12月14日",
        description: "完成 IBM SkillsBuild 数据基础认证课程，涵盖核心数据概念、数据解读与实用数据素养。",
      },
      {
        id: "gemini-certified-student",
        issuer: "Google for Education",
        title: "Gemini Certified Student",
        localTitle: "Gemini 认证学生",
        level: "大学阶段",
        issued: "2026年12月6日",
        validUntil: "2029年12月6日",
        description: "具备在教育场景中有效运用 Google AI 工具的基础知识、技能与综合能力。",
      },
    ],
    skillGroups: [
      {
        title: "商务沟通",
        items: ["专业沟通", "商务谈判", "利益相关方关系", "商务演讲"],
      },
      {
        title: "战略传播",
        items: ["企业传播", "公共关系", "传播策划", "战略思维"],
      },
      {
        title: "管理能力",
        items: ["团队领导力", "活动管理", "团队协调", "项目管理"],
      },
      {
        title: "技术应用",
        items: ["AI 工具", "提示词工程", "AI 辅助创意开发", "数字办公效率"],
      },
    ],
    tools: enTools,
    highlights: {
      label: "领导力与行动力",
      statement: "把计划落到实处，让想法面向人群发声",
      text: "涵盖项目统筹、工作坊主持、自主创业与大型活动执行。",
      items: [
        { title: "AI Creative Lab", text: "担任项目负责人与工作坊主讲人的实战经验。" },
        { title: "自主创业", text: "独立创立并运营两家小型消费品牌。" },
        { title: "合作拓展", text: "赞助外联、方案路演及利益相关方沟通。" },
        { title: "组织领导力", text: "在多项学生主导项目中统筹团队分工与推进。" },
      ],
    },
    contact: {
      lead: "积极寻求专业发展机会，希望发挥自身所长，为企业成长贡献力量并不断提升职业能力。",
      cta: "有合适的工作或实习机会吗？",
    },
  },
};
