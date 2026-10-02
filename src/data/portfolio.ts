export type SectionId = 'hero' | 'about' | 'skills' | 'experience' | 'certificates' | 'timeline' | 'contact';

export interface AppState {
  currentSection: SectionId;
  scrollProgress: number;
  isFreeCamera: boolean;
  soundEnabled: boolean;
  activeSkill: string | null;
  activeServerBlade: number | null;
  glitchTrigger: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Kepanitiaan' | 'Organisasi & Magang' | 'Public Speaking';
  color: string;
  description: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Cybersecurity & Tech' | 'Leadership & Organization' | 'Public Speaking';
  year: string;
  color: string;
  description: string;
  image?: string;
  credentialUrl?: string;
  tags: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Nur Rahman",
    title: "Computer Science Scholar, System Architect & 3D Interactive Engineer",
    tagline: "Exploring High-Performance Computing, 3D Web Graphics, Cyber Security & Digital Leadership.",
    bio: "Mahasiswa S1 Ilmu Komputer Universitas Lambung Mangkurat dengan fondasi kokoh di bidang Teknik Jaringan Komputer & Telekomunikasi (TJKT SMKN 1 Banjarmasin). Berpengalaman aktif dalam kepemimpinan organisasi kemahasiswaan, public speaking, edukasi keamanan siber, serta arsitektur teknologi interaktif modern.",
    stats: [
      { label: "Tahun di Dunia Teknologi", value: "9+", sub: "Sejak 2015" },
      { label: "Peran Organisasi & Proker", value: "10+", sub: "BEM, HIMAKOM & MC" },
      { label: "Riset & Proyek Sistem", value: "15+", sub: "Web 3D & Jaringan" },
      { label: "Kesiapan Cyber Sistem", value: "99.9%", sub: "Security & Dev Ready" }
    ],
    social: {
      instagram: "https://www.instagram.com/mangch._",
      email: "Rahmannch19@gmail.com",
      github: "https://github.com/RahmannCH"
    }
  },
  experiences: [
    {
      id: "exp-mengabdi",
      role: "Pemateri Keamanan Digital",
      organization: "HIMAKOM Mengabdi",
      period: "2025 / 2026",
      type: "Public Speaking",
      color: "#00f0ff",
      description: "Menjadi narasumber edukasi literasi keamanan siber bagi masyarakat umum dan pelajar.",
      highlights: [
        "Membawakan materi identifikasi ancaman URL / link phishing & rekayasa sosial",
        "Mempraktikkan cara pengamanan kredensial digital dan proteksi data pribadi",
        "Memberikan solusi mitigasi serangan siber pada perangkat mobile dan komputer"
      ]
    },
    {
      id: "exp-eksmud-1",
      role: "Magang Bidang Kemasyarakatan",
      organization: "Eksekutif Muda (EKSMUD) BEM",
      period: "Tahap I",
      type: "Organisasi & Magang",
      color: "#ff0077",
      description: "Menjalankan program advokasi publik, aksi sosial kemahasiswaan, dan integrasi hubungan masyarakat.",
      highlights: [
        "Terlibat dalam perancangan inisiatif pemberdayaan sosial mahasiswa",
        "Mengorganisir koordinasi lintas bidang untuk kegiatan bakti kemasyarakatan",
        "Memperkuat kapabilitas manajerial dan komunikasi diplomasi publik"
      ]
    },
    {
      id: "exp-eksmud-2",
      role: "Magang Bidang Media Kreatif",
      organization: "Eksekutif Muda (EKSMUD) BEM",
      period: "Tahap II",
      type: "Organisasi & Magang",
      color: "#7928ca",
      description: "Berfokus pada strategi komunikasi visual, produksi konten digital, dan publikasi media organisasi.",
      highlights: [
        "Mengembangkan konsep visual kreatif dan alur publikasi informasi BEM",
        "Kolaborasi desain grafis dan branding visual kegiatan resmi kemahasiswaan",
        "Mengoptimalkan penyampaian pesan digital ke publik kampus secara terstruktur"
      ]
    },
    {
      id: "exp-mc-rkik",
      role: "Master of Ceremonies (MC)",
      organization: "Rakat Keluarga Ilmu Komputer (RKIK)",
      period: "2025 / 2026",
      type: "Public Speaking",
      color: "#00ff66",
      description: "Memimpin dan mengarahkan jalannya inaugurasi serta malam keakraban keluarga besar Ilmu Komputer.",
      highlights: [
        "Memandu acara formal dan non-formal dengan penguasaan panggung yang dinamis",
        "Membangun antusiasme peserta dan menjaga ketepatan waktu rundown acara",
        "Menjadi jembatan komunikasi antara panitia, dosen, dan seluruh mahasiswa"
      ]
    },
    {
      id: "exp-mc-visit",
      role: "Master of Ceremonies (MC)",
      organization: "HIMAKOM Visit",
      period: "2025 / 2026",
      type: "Public Speaking",
      color: "#ffaa00",
      description: "Memandu sesi kunjungan institusional dan studi banding relasi eksternal himpunan.",
      highlights: [
        "Menjaga etika protokoler formal dalam menyambut tamu instansi dan delegasi",
        "Menghidupkan sesi diskusi, tanya-jawab, dan penyerahan plakat penghargaan",
        "Merepresentasikan citra profesional HIMAKOM FMIPA ULM"
      ]
    },
    {
      id: "exp-mc-tapak",
      role: "Master of Ceremonies (MC)",
      organization: "Tapak Desa",
      period: "2025 / 2026",
      type: "Public Speaking",
      color: "#00d4ff",
      description: "Memandu acara pengabdian masyarakat dan interaksi edukasi di desa binaan.",
      highlights: [
        "Menyampaikan sambutan interaktif kepada warga desa dan tokoh masyarakat",
        "Memimpin alur agenda pengabdian dengan pendekatan komunikatif dan inklusif",
        "Menciptakan suasana hangat antara relawan mahasiswa dan warga setempat"
      ]
    }
  ] as ExperienceItem[],
  certificates: [
    {
      id: "cert-cyber",
      title: "Cybersecurity & Phishing Defense Trainer",
      issuer: "HIMAKOM Mengabdi // Edukasi Siber",
      category: "Cybersecurity & Tech",
      year: "2026",
      color: "#00f0ff",
      description: "Sertifikat penghargaan sebagai pemateri resmi edukasi keamanan digital, mitigasi phishing URL, dan keamanan data publik.",
      tags: ["Cybersecurity", "Phishing Mitigation", "Speaker", "Security Trainer"]
    },
    {
      id: "cert-eksmud-bem",
      title: "Eksekutif Muda BEM (Kemasyarakatan & Media Kreatif)",
      issuer: "Badan Eksekutif Mahasiswa (BEM)",
      category: "Leadership & Organization",
      year: "2026",
      color: "#ff0077",
      description: "Sertifikat penyelesaian program magang kepemimpinan Eksekutif Muda BEM pada Bidang Kemasyarakatan dan Bidang Media Kreatif.",
      tags: ["Leadership", "BEM", "Media Kreatif", "Social Affairs"]
    },
    {
      id: "cert-mc-rkik",
      title: "Master of Ceremonies - Rakat Keluarga Ilmu Komputer",
      issuer: "Panitia RKIK HIMAKOM",
      category: "Public Speaking",
      year: "2025",
      color: "#00ff66",
      description: "Sertifikat apresiasi atas keberhasilan memandu jalannya rangkaian malam keakraban Rakat Keluarga Ilmu Komputer.",
      tags: ["Master of Ceremonies", "Public Speaking", "Event Host"]
    },
    {
      id: "cert-mc-visit",
      title: "Master of Ceremonies - HIMAKOM Visit & Relations",
      issuer: "Himpunan Mahasiswa Ilmu Komputer",
      category: "Public Speaking",
      year: "2025",
      color: "#ffaa00",
      description: "Sertifikat penghargaan atas peran sebagai pemandu acara resmi kunjungan institusi dan hubungan eksternal.",
      tags: ["Public Speaking", "External Relations", "Event Host"]
    },
    {
      id: "cert-mc-tapak",
      title: "Master of Ceremonies - Program Tapak Desa",
      issuer: "Panitia Pengabdian Tapak Desa",
      category: "Public Speaking",
      year: "2025",
      color: "#7928ca",
      description: "Sertifikat apresiasi sebagai MC utama kegiatan pengabdian sosial dan pemberdayaan masyarakat desa binaan.",
      tags: ["Community Service", "MC", "Public Engagement"]
    },
    {
      id: "cert-tjkt",
      title: "Computer Network & Telecom Infrastructure Specialist",
      issuer: "SMKN 1 Banjarmasin (TJKT)",
      category: "Cybersecurity & Tech",
      year: "2025",
      color: "#00d4ff",
      description: "Sertifikasi keahlian teknis instalasi, routing, switching, keamanan jaringan, dan manajemen server infrastruktur.",
      tags: ["Networking", "Cisco/Mikrotik", "Server Management", "TJKT"]
    }
  ] as CertificateItem[],
  skills: [
    {
      id: "prog",
      name: "Programming & Web 3D",
      category: "Software",
      level: 95,
      color: "#00f0ff",
      description: "TypeScript, React 19, Three.js, R3F, Node.js, Python, AI Agent Integration, Fullstack Systems.",
      tags: ["React", "TypeScript", "NodeJS", "Python", "ThreeJS", "Fullstack"]
    },
    {
      id: "ai",
      name: "AI Agents & Engineering",
      category: "Artificial Intelligence",
      level: 90,
      color: "#ff0077",
      description: "9Router Multi-Account Routing, Autonomous Coding Agents, Finite State Machines, Project Orchestration Engine.",
      tags: ["Gemini", "OpenAI", "Agent Loops", "Custom Orchestration", "Routing"]
    },
    {
      id: "net",
      name: "Computer Networking & Security",
      category: "Infrastructure",
      level: 88,
      color: "#7928ca",
      description: "Routing, Switching, Mikrotik, Linux Hardening, Web Application Security.",
      tags: ["Mikrotik", "Cisco", "Routing", "TJKT", "Cybersecurity"]
    },
    {
      id: "hw",
      name: "Hardware & Embedded Systems",
      category: "Engineering",
      level: 82,
      color: "#00ff66",
      description: "Computer architecture, PC building & diagnostics, IoT prototyping, low-level interface controls.",
      tags: ["Hardware", "IoT", "Arduino", "Electronics", "PC Building"]
    }
  ],
  timeline: [
    {
      year: "2015 - 2021",
      phase: "PHASE 01: GENESIS",
      title: "Pondasi Awal & Eksplorasi Komputer",
      desc: "Ketertarikan mendalam pada mekanisme sistem operasi, arsitektur komputer, coding logika dasar, dan infrastruktur digital."
    },
    {
      year: "2021 - 2025",
      phase: "PHASE 02: INFRASTRUCTURE",
      title: "SMKN 1 Banjarmasin - TJKT",
      desc: "Mempelajari spesialisasi Teknik Jaringan Komputer dan Telekomunikasi. Merakit jaringan skala institusi, server management, dan routing protocols."
    },
    {
      year: "2025 - PRESENT",
      phase: "PHASE 03: SYNTHESIS & LEADERSHIP",
      title: "S1 Ilmu Komputer - FMIPA ULM",
      desc: "Menekuni algoritma komputasi tingkat lanjut, 3D Web Graphics, Artificial Intelligence, kepemimpinan BEM, public speaking MC, dan edukasi keamanan siber."
    }
  ]
};
