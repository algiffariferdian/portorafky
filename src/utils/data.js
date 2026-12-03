import {
  BriefcaseBusiness,
  Brain,
  ClipboardList,
  Laptop,
  UsersRound,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FiGithub } from "react-icons/fi";
import PROJECT_IMG_2 from "../assets/images/project-2.webp";
import PROJECT_IMG_4 from "../assets/images/project-4.webp";
import PROJECT_IMG_6 from "../assets/images/project-6.webp";
import PROJECT_IMG_7 from "../assets/images/project-7.png";
import RADEAN_SHOES_LOGO from "../assets/images/radeanshoes-logo.png";
import UV_ANIM_TOOLS_COVER from "../assets/images/uvanimtools-cover.svg";
import ALLO_BANK_EVIDENCE from "../assets/images/allobank.jpg";
import CUSSONS_EVIDENCE from "../assets/images/cussons.jpg";
import BRI_EVIDENCE from "../assets/images/bri.jpg";
import RUHAMA_EVIDENCE from "../assets/images/ruberman.jpg";
import ASAR_HUMANITY_EVIDENCE from "../assets/images/asarhumanity.jpeg";
import PETRA_EVIDENCE from "../assets/images/petra.jpeg";
import TOEFL_EVIDENCE from "../assets/images/toefl.jpg";
import WORKSHOP_EVIDENCE from "../assets/images/workshop.jpg";
import BNSP_EVIDENCE from "../assets/images/bnsp.jpg";
import COPYRIGHT_EVIDENCE from "../assets/images/HKI.jpg";

// Replace each evidenceImage with the corresponding photo or document image
// when it is ready. Keep the source unique per record and use a landscape image.
export const PROFESSIONAL_EXPERIENCE = [
  {
    id: "allo-bank-technical-support",
    title: {
      id: "Technical Support & Operations",
      en: "Technical Support & Operations",
    },
    company: "Training 4DX Allo Bank",
    period: { id: "Juni–Juli 2026", en: "June–July 2026" },
    location: {
      id: "Mampang Prapatan, Jakarta Selatan",
      en: "Mampang Prapatan, South Jakarta",
    },
    description: {
      id: "Menyiapkan laptop, alat presentasi, kebutuhan listrik, dan ruang pelatihan untuk Training Leadership Mindset & Strategic Execution Allo Bank. Saya juga mengecek perangkat, membantu saat ada kendala, dan berkoordinasi dengan tim selama acara.",
      en: "Supported the technical needs of Allo Bank’s Leadership Mindset & Strategic Execution training for BOD-1 leaders. Prepared laptops and presentation equipment, power and room setup, checked devices, resolved technical issues, and coordinated on-site support throughout the event.",
    },
    evidenceImage: ALLO_BANK_EVIDENCE,
  },
  {
    id: "pz-cussons-event-facilitator",
    title: {
      id: "Event Logistics Manager & Team Building Facilitator",
      en: "Event Logistics Manager & Team Building Facilitator",
    },
    company: "PT Pz Cussons Indonesia",
    period: { id: "Juni 2026", en: "June 2026" },
    location: { id: "Semarang, Jawa Tengah", en: "Semarang, Central Java" },
    description: {
      id: "Menyiapkan dan membagikan perlengkapan team building, lalu memastikan semuanya siap digunakan. Saya juga memandu peserta, menjelaskan aktivitas, dan membantu acara berjalan lancar.",
      en: "Managed logistics and equipment readiness for a team-building event, including equipment distribution and checks. Facilitated participant challenges, explained activities, encouraged engagement, and supported smooth event delivery.",
    },
    evidenceImage: CUSSONS_EVIDENCE,
  },
  {
    id: "jambore-bri-event-logistics",
    title: { id: "Event Logistics Manager", en: "Event Logistics Manager" },
    company: "Jambore Mantri Bank BRI",
    period: { id: "April 2026", en: "April 2026" },
    location: {
      id: "Lembang, Bandung Barat, Jawa Barat",
      en: "Lembang, West Bandung, West Java",
    },
    description: {
      id: "Mengatur persiapan dan pembagian perlengkapan untuk Jambore Mantri Bank BRI. Saya mencatat kebutuhan, mengecek ketersediaan barang, dan mendukung kegiatan untuk 580 peserta.",
      en: "Managed and coordinated logistics for Jambore Mantri Bank BRI, from preparation and distribution to equipment checks and availability. Supported smooth event operations for 580 participants.",
    },
    evidenceImage: BRI_EVIDENCE,
  },
  {
    id: "ruhama-general-affairs",
    title: { id: "General Affairs", en: "General Affairs" },
    company: "PT Ruhama Berkah Mandiri",
    period: { id: "April–Juli 2026", en: "April–July 2026" },
    location: {
      id: "Ciputat, Tangerang Selatan",
      en: "Ciputat, South Tangerang",
    },
    description: {
      id: "Mencatat aset dan kebutuhan fasilitas kantor, membantu administrasi harian, serta menyiapkan dokumen dan perlengkapan untuk acara perusahaan.",
      en: "Supported company asset management, office facilities, and operational administration. Organized event documents and assets, and helped meet daily operational needs to keep company activities running smoothly.",
    },
    evidenceImage: RUHAMA_EVIDENCE,
  },
  {
    id: "asar-humanity-software-developer",
    title: { id: "Software Developer", en: "Software Developer" },
    company: "Asar Humanity",
    period: {
      id: "September 2025–Maret 2026",
      en: "September 2025–March 2026",
    },
    location: { id: "Tapos, Depok · Jarak jauh", en: "Tapos, Depok · Remote" },
    description: {
      id: "Menganalisis kebutuhan dan merancang sistem manajemen aset serta pelaporan program (LPJ) berbasis web. Sistem ini membantu tim mengelola data dan menyusun laporan kegiatan sosial dengan lebih teratur.",
      en: "Analyzed and designed a web-based asset management system and program reporting system to support the digitalization of social initiatives. Helped organize data and information and make reporting workflows more structured and efficient.",
    },
    evidenceImage: ASAR_HUMANITY_EVIDENCE,
  },
  {
    id: "petra-mobile-developer",
    title: { id: "Mobile Developer", en: "Mobile Developer" },
    company: "PT Petra Sejahtera Abadi",
    period: { id: "Maret–Juni 2025", en: "March–June 2025" },
    location: {
      id: "Serpong Utara, Tangerang Selatan",
      en: "North Serpong, South Tangerang",
    },
    description: {
      id: "Membuat aplikasi Android untuk stock opname gudang dengan Java dan Firebase. Aplikasi ini mendukung pencatatan stok harian, laporan persediaan, dan pemeriksaan data oleh supervisor.",
      en: "Designed an Android warehouse stock-taking application using Java and Firebase. Supported daily stock records, inventory report visualizations, supervisor data validation, and troubleshooting to improve inventory efficiency and accuracy.",
    },
    evidenceImage: PETRA_EVIDENCE,
  },
];

export const EDUCATION = [
  {
    institution: "Universitas Pamulang",
    qualification: {
      id: "S1 Teknik Informatika",
      en: "Bachelor’s degree in Informatics Engineering",
    },
    detail: { id: "IPK 3,82", en: "GPA 3.82" },
    period: "2022–2026",
    location: {
      id: "Tangerang Selatan, Banten",
      en: "South Tangerang, Banten",
    },
  },
  {
    institution: "SMA Negeri 1 Tanjung",
    qualification: { id: "Sekolah Menengah Atas", en: "Senior High School" },
    detail: { id: "Nilai 86", en: "Score 86" },
    period: "2019–2022",
    location: { id: "Brebes, Jawa Tengah", en: "Brebes, Central Java" },
  },
];

export const LANGUAGES = [
  {
    name: { id: "Bahasa Indonesia", en: "Indonesian" },
    level: { id: "Fasih", en: "Fluent / Native" },
  },
  {
    name: { id: "Bahasa Inggris", en: "English" },
    level: { id: "Menengah", en: "Intermediate" },
  },
];

export const TRAINING = [
  {
    id: "toefl-prediction-test",
    title: "TOEFL Prediction Test",
    provider: "Lembaga Bahasa Universitas Pamulang",
    period: {
      id: "November 2025–November 2027",
      en: "November 2025–November 2027",
    },
    detail: { id: "Skor 413", en: "Score: 413" },
    description: {
      id: "Mengikuti TOEFL Prediction Test untuk mengukur kemampuan listening, structure and written expression, serta reading.",
      en: "TOEFL prediction test assessing Listening Comprehension, Structure and Written Expression, and Reading Comprehension.",
    },
    evidenceImage: TOEFL_EVIDENCE,
  },
  {
    id: "ai-academic-writing",
    title: {
      id: "Pemanfaatan AI dalam Penulisan Karya Ilmiah",
      en: "Using AI in Academic Writing",
    },
    provider: {
      id: "Teknik Informatika, Universitas Pamulang",
      en: "Informatics Engineering, Universitas Pamulang",
    },
    period: { id: "Desember 2024", en: "December 2024" },
    description: {
      id: "Pelatihan penggunaan AI untuk mencari dan mengolah informasi serta membantu menulis karya ilmiah dengan lebih terstruktur.",
      en: "Workshop on using artificial intelligence to support academic writing, information search and processing, and structured writing.",
    },
    evidenceImage: WORKSHOP_EVIDENCE,
  },
];

export const CERTIFICATIONS = [
  {
    id: "bnsp-programming",
    title: {
      id: "Sertifikasi BNSP Skema Pemrograman",
      en: "BNSP Programming Scheme Certification",
    },
    issuer: "LSP Universitas Pamulang",
    period: {
      id: "Desember 2025–Desember 2028",
      en: "December 2025–December 2028",
    },
    description: {
      id: "Uji kompetensi skema pemrograman berdasarkan unit kompetensi yang ditetapkan BNSP.",
      en: "Programming competency assessment against units defined for the BNSP certification scheme.",
    },
    evidenceImage: BNSP_EVIDENCE,
  },
];

export const ACHIEVEMENTS = [
  {
    id: "asar-humanity-copyright",
    title: {
      id: "Pencatatan Hak Cipta Sistem Informasi Manajemen Aset dan Pelaporan Program Berbasis Web dengan Metode Waterfall pada Asar Humanity",
      en: "Copyright Registration: Web-Based Asset Management and Program Reporting System Using the Waterfall Method at Asar Humanity",
    },
    issuer:
      "Kementerian Hukum Republik Indonesia · Direktorat Jenderal Kekayaan Intelektual",
    period: { id: "Juni 2026", en: "June 2026" },
    detail: {
      id: "Nomor pencatatan 001294472",
      en: "Registration no. 001294472",
    },
    description: {
      id: "Hak cipta program komputer untuk sistem manajemen aset dan pelaporan program berbasis web yang dikembangkan bersama Asar Humanity.",
      en: "Copyright registration for a computer program: a web-based asset management and program reporting system collaboratively developed to support Asar Humanity’s asset management and social program reporting.",
    },
    evidenceImage: COPYRIGHT_EVIDENCE,
  },
];

export const SKILLS_CATEGORY = [
  {
    key: "operations",
    title: {
      id: "Administrasi & Operasional",
      en: "Administration & Operations",
    },
    description: {
      id: "Mengurus data, dokumen, dan kebutuhan operasional sehari-hari.",
      en: "Keeping day-to-day work and operational needs organized.",
    },
    icon: ClipboardList,
    skills: [
      { id: "Administrasi operasional", en: "Operational administration" },
      { id: "Microsoft Office", en: "Microsoft Office" },
      { id: "Pengolahan data", en: "Data processing" },
      { id: "Dokumentasi & pelaporan", en: "Documentation & reporting" },
      { id: "Pengelolaan aset", en: "Asset management" },
      { id: "Logistik Management", en: "Logistics Management" },
    ],
  },
  {
    key: "analysis",
    title: {
      id: "Analisis & Pemecahan Masalah",
      en: "Analysis & Problem Solving",
    },
    description: {
      id: "Memahami kebutuhan, merapikan informasi, lalu menentukan langkah berikutnya.",
      en: "Analyzing needs, organizing information, and planning practical next steps.",
    },
    icon: Brain,
    skills: [
      { id: "Analisis sistem", en: "System analysis" },
      { id: "Pemecahan masalah", en: "Problem solving" },
      { id: "Berpikir analitis", en: "Analytical thinking" },
      { id: "Perancangan perangkat lunak", en: "Software design" },
    ],
  },
  {
    key: "collaboration",
    title: {
      id: "Kolaborasi & Komunikasi",
      en: "Collaboration & Communication",
    },
    description: {
      id: "Berkomunikasi dan bekerja sama dengan tim maupun peserta kegiatan.",
      en: "Working effectively with teams, participants, and stakeholders.",
    },
    icon: UsersRound,
    skills: [
      { id: "Kerja sama tim", en: "Teamwork" },
      { id: "Komunikasi interpersonal", en: "Interpersonal communication" },
      { id: "Adaptabilitas", en: "Adaptability" },
      { id: "Cepat belajar", en: "Fast learner" },
    ],
  },
  {
    key: "digital",
    title: {
      id: "Teknologi & Perangkat Digital",
      en: "Technology & Digital Tools",
    },
    description: {
      id: "Menggunakan teknologi untuk membantu pekerjaan sehari-hari.",
      en: "Using technology to support work and operational services.",
    },
    icon: Laptop,
    skills: [
      { id: "Dukungan teknis", en: "Technical support" },
      { id: "Sistem berbasis web", en: "Web-based systems" },
      { id: "Aplikasi Android", en: "Android applications" },
      { id: "JavaScript", en: "JavaScript" },
      { id: "Firebase", en: "Firebase" },
      { id: "Blender 3D", en: "Blender 3D" },
      { id: "Microsoft Office", en: "Microsoft Office" },
    ],
  },
];

export const PROJECT = [
  {
    id: 7,
    translationKey: "radean",
    title: "Radean Shoes E-Commerce",
    description:
      "An online shoe store with product catalog, cart and checkout, customer orders and reviews, plus admin tools for catalog, vouchers, and Midtrans payments.",
    image: RADEAN_SHOES_LOGO,
    imageFit: "contain",
    tags: ["Laravel 13", "PHP", "Midtrans"],
    liveUrl: null,
    githubUrl: "https://github.com/algiffariferdian/radeanshoes",
    featured: true,
    category: "E-Commerce",
  },
  {
    id: 8,
    translationKey: "uvAnimTools",
    title: "UVAnimTools",
    description:
      "A Blender add-on that turns MP4 clips into texture atlases and creates UV animation materials with frame keyframes.",
    image: UV_ANIM_TOOLS_COVER,
    tags: ["Blender", "Python", "FFmpeg", "Pillow"],
    liveUrl: null,
    githubUrl: "https://github.com/algiffariferdian/UVAnimTools",
    featured: true,
    category: "Developer Tool",
  },
  {
    id: 2,
    translationKey: "hat",
    title: "Custom Hat E-Commerce",
    description:
      "An e-commerce website for ordering personalized hats with custom designs.",
    image: PROJECT_IMG_4,
    tags: ["Next.js", "Neon", "Tailwind"],
    liveUrl: null,
    githubUrl: "https://github.com/algiffariferdian/miderahatsv3",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 4,
    translationKey: "asarHumanity",
    title: "Asar Humanity Asset & Program Reporting System",
    description:
      "A centralized platform for Asar Humanity's asset administration, inventory loans and returns, activity documentation, and program reporting.",
    image: PROJECT_IMG_7,
    tags: ["Laravel", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://sistemmanajemenasarhumanity.org/",
    githubUrl: null,
    featured: false,
    category: "Web Application",
  },
  {
    id: 5,
    translationKey: "portfolio",
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website to present selected work, skills, and professional experience.",
    image: PROJECT_IMG_2,
    tags: ["Vite", "React", "Tailwind"],
    liveUrl: null,
    githubUrl: "https://github.com/algiffariferdian/portorafky",
    featured: false,
    category: "Portfolio",
  },
  {
    id: 6,
    translationKey: "stock",
    title: "Stock Opname Warehouses App",
    description:
      "An Android application for recording stock takes and tracking warehouse inventory.",
    image: PROJECT_IMG_6,
    tags: ["Java", "Firebase", "Android Studio"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    category: "Mobile",
  },
];

export const SOCIAL_LINK = [
  {
    name: "GitHub",
    icon: FiGithub,
    url: "https://github.com/algiffariferdian",
  },
];

export const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: "rafkyferdian2574@gmail.com" },
  { icon: Phone, label: "Phone", value: "+62 857 5932 8890" },
  {
    icon: MapPin,
    label: "Location",
    value: { id: "Brebes, Jawa Tengah", en: "Brebes, Central Java" },
  },
];
