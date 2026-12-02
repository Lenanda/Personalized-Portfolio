export type ProjectCategory = 'all' | 'enterprise' | 'ai-ml' | 'qa-web';

export type CertificationCategory = 'all' | 'cloud-ai' | 'programming-data' | 'achievements';

export type SkillDomainId = 'all' | 'backend' | 'database-cloud' | 'ai-ml' | 'frontend-tools';

export interface PersonalInfoItem {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
}

export interface SkillCategory {
  id: Exclude<SkillDomainId, 'all'>;
  title: string;
  tone: 'teal' | 'sky' | 'indigo' | 'slate';
  skills: string[];
}

export interface ExperienceTrack {
  id: string;
  title: string;
  role: string;
  period: string;
  summary?: string;
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  organization: string;
  subtitle?: string;
  isCurrent: boolean;
  tracks?: ExperienceTrack[];
  bullets?: string[];
}

export type ProjectIconKey =
  | 'database'
  | 'anchor'
  | 'scan-face'
  | 'flask'
  | 'brain'
  | 'bell'
  | 'mic'
  | 'volume';

export interface ProjectItem {
  id: string;
  title: string;
  badge?: {
    text: string;
    variant: 'active' | 'private';
  };
  featured: boolean;
  category: Exclude<ProjectCategory, 'all'>;
  icon: ProjectIconKey;
  description: string;
  tags: string[];
  relatedTrackId?: string;
  relatedExperienceOrg?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  period: string;
  institution: string;
  description: string;
  isCurrent: boolean;
  coursework?: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  name: string;
  note: string;
  category: Exclude<CertificationCategory, 'all'>;
  href?: string;
  downloadFile?: string;
  actionLabel: string;
  disabled?: boolean;
}

export const PORTFOLIO_PROFILE = {
  brand: 'asa.dev',
  availability: 'Open to opportunities',
  nameParts: {
    first: 'Allenanda',
    highlight: 'Sheva',
    last: 'Athallah',
  },
  fullName: 'Allenanda Sheva Athallah',
  title: 'Software Engineer & AI/ML Engineer',
  tagline: ['Backend Systems', 'Computer Vision', 'Applied Machine Learning'],
  heroSummary:
    'Computer Science undergraduate at BINUS University (2027) with hands-on experience building production REST APIs for an enterprise fleet-management platform, a role-secured dynamic data-management platform on .NET and SQL Server, and end-to-end computer vision features. Comfortable moving across the stack, verifying system behaviour rather than assuming, and taking ownership of ambiguous problems through to completion.',
  cvPath: '/CV-Allenanda_Sheva_Athallah.pdf',
  cvFileName: 'CV-Allenanda_Sheva_Athallah.pdf',
  toeflPath: '/TOEFL-Certificate-Allenanda_Sheva.pdf',
  toeflFileName: 'TOEFL-Certificate-Allenanda_Sheva.pdf',
  socials: {
    github: 'https://github.com/Lenanda',
    linkedin: 'https://www.linkedin.com/in/allenanda-sheva-athallah-672a15292/',
    email: 'mailto:allenanda.sheva@gmail.com',
  },
  currentWorkSnapshot: {
    comment: 'current work @ Telkomsigma',
    project: 'Data Source Management',
    role: 'Backend Engineer',
    stack: ['C# .NET 10', 'Blazor', 'SQL Server'],
    arch: 'Dynamic DDL + RBAC + Audit Log',
    security: 'Injection-safe by design',
    status: 'open_to_work',
  },
  highlights: [
    {
      value: '4',
      label: 'Enterprise Delivery Tracks',
      context: 'Telkomsigma · PIS · Pertamina',
    },
    {
      value: '8',
      label: 'Engineering & AI Projects',
      context: 'Production systems & research',
    },
    {
      value: '14',
      label: 'API Capabilities Tested',
      context: '19 severity-ranked QA findings',
    },
    {
      value: '12',
      label: 'Verified Credentials',
      context: 'Cloud, GenAI, ML & ICPC',
    },
  ],
};

export const PERSONAL_INFO: PersonalInfoItem[] = [
  { label: 'Full Name', value: 'Allenanda Sheva Athallah' },
  { label: 'Phone', value: '+62 822-9966-1392', copyable: true },
  {
    label: 'Email',
    value: 'allenanda.sheva@gmail.com',
    href: 'mailto:allenanda.sheva@gmail.com',
    copyable: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/allenanda-sheva-athallah',
    href: 'https://www.linkedin.com/in/allenanda-sheva-athallah-672a15292/',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Lenanda',
    href: 'https://github.com/Lenanda',
    external: true,
  },
  { label: 'Location', value: 'Jakarta Selatan, Indonesia' },
];

export const SPECIALIZATIONS: string[] = [
  'Backend Engineer',
  'AI / ML Engineer',
  'Data Scientist',
  'Full-Stack Dev',
];

export const CAREER_OBJECTIVE =
  'Computer Science undergraduate at BINUS University (lulus 2027) dengan pengalaman hands-on membangun production REST API untuk platform enterprise fleet-management, platform data-management dinamis berbasis role pada .NET dan SQL Server, serta fitur computer vision end-to-end. Terbiasa bergerak lintas stack, memverifikasi perilaku sistem alih-alih berasumsi, dan mengambil ownership atas masalah ambigu sampai selesai.';

export const KEY_TRAITS: string[] = [
  'Quick learner and adaptable across tech stacks',
  'Verifies system behaviour — doesn’t assume',
  'Takes ownership of ambiguous problems through to completion',
  'Proactive in clarifying requirements before implementation',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend & Architecture',
    tone: 'teal',
    skills: [
      '.NET 8 / 10 & C#',
      'Blazor / MudBlazor',
      'Clean Architecture',
      'Repository / Unit of Work',
      'REST API Design',
      'FastAPI',
      'CQRS + MediatR',
      'Entity Framework Core',
      'OpenID Connect (SSO)',
      'Role-Based Access Control',
    ],
  },
  {
    id: 'database-cloud',
    title: 'Database & Cloud',
    tone: 'sky',
    skills: [
      'PostgreSQL',
      'SQL Server',
      'DDL / Schema Design',
      'SQL',
      'Microsoft Azure',
      'Azure Blob Storage',
      'Azure Key Vault',
      'Amazon Web Services',
      'SendGrid',
      'Docker',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    tone: 'indigo',
    skills: [
      'Computer Vision',
      'YOLO',
      'DeepFace',
      'OpenCV',
      'Deep Learning',
      'Machine Learning',
      'Supervised Learning',
      'RAG',
      'Speech Recognition',
      'Audio Processing',
      'Generative AI',
    ],
  },
  {
    id: 'frontend-tools',
    title: 'Frontend, Languages & Tools',
    tone: 'slate',
    skills: [
      'Python',
      'JavaScript / TypeScript',
      'Next.js',
      'HTML / CSS',
      'C / C++',
      'Java',
      'Git / GitHub / GitLab',
      'Postman',
      'Swagger / OpenAPI',
      'API Testing',
      'Secure Coding (Injection Prevention)',
      'Security Remediation (Fortify SAST)',
      'Agile Collaboration',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'telkomsigma',
    role: 'Software Engineer Intern',
    period: 'Feb 2026 — Present',
    organization: 'PT Sigma Cipta Caraka (Telkomsigma) · Telco & Enterprise Integration Delivery',
    subtitle: 'Kolaborasi dengan PT Pertamina International Shipping (PIS) · via BINUS Enrichment Program',
    isCurrent: true,
    tracks: [
      {
        id: 'dsm',
        title: 'DSM — Data Source Management',
        role: 'Backend Engineer',
        period: 'Aug 2026 — Present',
        summary:
          'Membangun aplikasi data-management terpusat untuk mengurangi ketergantungan pada file Excel yang tersebar — langkah transisi sebelum penerapan data warehouse penuh.',
        bullets: [
          'Membangun aplikasi web dengan .NET 10 Blazor Web App (Interactive Server), MudBlazor, EF Core, dan SQL Server; mengintegrasikan login SSO korporat via OpenID Connect dan memakai klaim role/position saat login.',
          'Merancang DDL generation service dinamis (create/alter/drop tabel fisik dari skema buatan pengguna) dengan whitelist identifier + parameterized SQL untuk mencegah SQL injection; menambah auto-increment primary key, soft-delete (ACTIVE/INACTIVE), dan ubah tipe kolom via ALTER COLUMN.',
          'Implementasi role-based access control (ADMIN/USER), filter data per position, guard hapus data 3 lapis (UI, komponen, server), dan audit log untuk perubahan skema/data serta login-logout.',
          'Fitur download/upload template Excel (ClosedXML) dengan dialog preview baris valid/tidak valid sebelum disimpan, serta edit data per baris; iterasi berdasarkan feedback senior dan UAT.',
          'Menyiapkan dan menyerahkan codebase untuk migrasi ke repository TFS client (branch baru, hapus konfigurasi CI, secrets dibersihkan sebelum handover).',
        ],
      },
      {
        id: 'mapping-api',
        title: 'Mapping API Console — QA Support',
        role: 'API & UI/UX Testing',
        period: 'Sep — Okt 2026',
        bullets: [
          'Menguji UI/UX dan endpoint REST pada engine integrasi API-mapping di 14 capability (service rule, route/forwarding, versioning, RBAC, audit trail, webhook log) memakai Postman, Swagger, dan browser DevTools dengan data dummy.',
          'Mendokumentasikan 19 temuan berdasarkan severity (termasuk yang terkait keamanan) lengkap dengan langkah reproduksi dalam report terstruktur untuk tim; melakukan re-test atas perbaikan dari engineer.',
        ],
      },
      {
        id: 'smartbunker',
        title: 'SmartBunker — Fleet Bunkering Management Platform',
        role: 'Backend Engineer',
        period: 'May — Jul 2026',
        summary:
          'Membangun dan memelihara REST API produksi untuk platform manajemen pengisian bahan bakar armada kapal PIS — dipakai langsung di operasional shipping Pertamina.',
        bullets: [
          'Membangun dan memelihara endpoint REST API di .NET 8 (Clean Architecture, Repository/Unit of Work) yang mencakup vessel bunker plan lifecycle 8 tahap, termasuk pagination, filtering multivalue, dan approval workflow dengan role-based auth (Assistant Manager & Pjs. Manager).',
          'Migrasi layanan email transaksional dari SMTP internal ke SendGrid, dengan secrets management via Azure Key Vault — menghilangkan hardcoded credentials dari codebase.',
          'Remediasi 2 temuan Fortify SAST prioritas tinggi: hardening model request terhadap under-posting dan mengganti connection string interpolated dengan parameterized builder untuk menutup celah heap-inspection.',
          'Menulis 10+ migrasi DDL inkremental untuk database PostgreSQL 15 di Azure — menambah kolom, constraint, dan index tanpa downtime.',
          'Memperbaiki bug timezone yang menyebabkan selisih 7 jam di seluruh audit trail platform (normalisasi ke GMT+7 / Asia/Jakarta).',
          'Berkolaborasi harian dengan frontend engineer (Next.js) dan senior backend engineer dalam workflow agile, proaktif mengklarifikasi requirement ambigu sebelum implementasi.',
        ],
      },
      {
        id: 'face-recognition',
        title: 'Face Recognition System — Pertamina Project',
        role: 'AI Engineer',
        period: 'Mar 2026',
        bullets: [
          'Mengembangkan dan mengintegrasikan fitur face recognition (Python, FastAPI, YOLO, DeepFace) untuk proyek ML enterprise.',
          'Implementasi registrasi wajah multi-angle (depan, kiri, kanan) untuk meningkatkan akurasi model.',
          'Membangun live video-stream processing pipeline untuk deteksi real-time.',
        ],
      },
    ],
  },
  {
    id: 'jupiter-it',
    role: 'Software Engineer (Part-Time)',
    period: 'Mar — Mei 2022',
    organization: 'Jupiter IT Solutions Samarinda',
    isCurrent: false,
    bullets: [
      'Memelihara aplikasi software dalam tim kecil menggunakan Python dan relational database.',
      'Debugging fitur, pengujian, dan peningkatan fitur yang ada.',
      'Mengelola version control menggunakan GitHub untuk kolaborasi tim.',
    ],
  },
  {
    id: 'himti',
    role: 'Member',
    period: '2023 — 2024',
    organization: 'Computer Science Student Association — HIMTI BINUS',
    isCurrent: false,
    bullets: [
      'Ikut mengorganisir event akademik dan non-akademik.',
      'Terlibat dalam sesi knowledge-sharing seputar programming dan software engineering.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dsm',
    title: 'DSM — Data Source Management',
    badge: { text: 'In Development — Telkomsigma', variant: 'active' },
    featured: true,
    category: 'enterprise',
    icon: 'database',
    description:
      'Aplikasi internal untuk penyimpanan dan pengelolaan data terpusat: pengguna mendesain tabel sendiri yang otomatis tersinkron ke tabel fisik SQL Server (dynamic DDL, aman dari SQL injection). Dilengkapi SSO, RBAC ADMIN/USER, audit log, import Excel dengan preview, dan soft-delete.',
    tags: [
      '.NET 10 / C#',
      'Blazor',
      'MudBlazor',
      'SQL Server',
      'EF Core',
      'OpenID Connect',
      'ClosedXML',
      'Docker',
    ],
    relatedTrackId: 'dsm',
    relatedExperienceOrg: 'PT Sigma Cipta Caraka (Telkomsigma)',
  },
  {
    id: 'smartbunker',
    title: 'SmartBunker — Fleet Bunkering Management',
    badge: { text: 'Production — Telkomsigma / PIS', variant: 'active' },
    featured: true,
    category: 'enterprise',
    icon: 'anchor',
    description:
      'Platform enterprise untuk manajemen pengisian bahan bakar armada kapal PIS secara real-time. Dibangun REST API lifecycle 8 tahap, approval workflow multi-role, email transaksional via SendGrid, security remediation (Fortify SAST), dan 10+ DDL migrations di Azure PostgreSQL.',
    tags: [
      '.NET 8 / C#',
      'Clean Architecture',
      'PostgreSQL',
      'Azure',
      'SendGrid',
      'Next.js',
      'GitLab',
      'Fortify SAST',
    ],
    relatedTrackId: 'smartbunker',
    relatedExperienceOrg: 'PT Sigma Cipta Caraka (Telkomsigma)',
  },
  {
    id: 'face-recognition',
    title: 'Face Recognition System',
    badge: { text: 'Internal — Pertamina (Confidential)', variant: 'private' },
    featured: true,
    category: 'ai-ml',
    icon: 'scan-face',
    description:
      'Enterprise computer vision system untuk Pertamina. Multi-angle face registration, live video-stream processing real-time, dibangun dengan DeepFace & YOLO dan disajikan via FastAPI REST API.',
    tags: ['Python', 'FastAPI', 'YOLO', 'DeepFace', 'OpenCV'],
    relatedTrackId: 'face-recognition',
    relatedExperienceOrg: 'PT Sigma Cipta Caraka (Telkomsigma)',
  },
  {
    id: 'mapping-api',
    title: 'Mapping API Console — API & UI/UX Testing',
    badge: { text: 'Internal — QA Support', variant: 'private' },
    featured: false,
    category: 'qa-web',
    icon: 'flask',
    description:
      'Pengujian engine integrasi API-mapping di 14 capability: 19 temuan didokumentasikan berdasarkan severity beserta langkah reproduksi, dan re-test atas perbaikan dari tim engineer.',
    tags: ['Postman', 'Swagger / OpenAPI', 'API Testing', 'DevTools'],
    relatedTrackId: 'mapping-api',
    relatedExperienceOrg: 'PT Sigma Cipta Caraka (Telkomsigma)',
  },
  {
    id: 'emotion-recognition',
    title: 'Emotion Recognition from Text',
    featured: false,
    category: 'ai-ml',
    icon: 'brain',
    description:
      'Model machine learning untuk klasifikasi emosi dari teks. Membangun pipeline preprocessing custom dan menerapkan supervised learning — mencapai akurasi >85% pada evaluation set.',
    tags: ['Python', 'Machine Learning', 'NLP', 'Supervised Learning'],
  },
  {
    id: 'subdue',
    title: 'SubDue — Subscription Reminder Platform',
    featured: false,
    category: 'qa-web',
    icon: 'bell',
    description:
      'Web app yang memungkinkan pengguna melacak dan membatalkan langganan dengan mudah. Deploy dan iterasi via GitHub.',
    tags: ['JavaScript', 'CSS', 'JSON', 'GitHub'],
  },
  {
    id: 'speech-to-text',
    title: 'Speech To Text',
    featured: false,
    category: 'ai-ml',
    icon: 'mic',
    description:
      'Sistem automatic speech recognition yang mengonversi audio ke transkripsi akurat, dioptimasi untuk Bahasa Indonesia dan Inggris.',
    tags: ['Speech Recognition', 'Deep Learning', 'Audio Processing', 'Python'],
  },
  {
    id: 'voice-recognition',
    title: 'Voice Recognition',
    featured: false,
    category: 'ai-ml',
    icon: 'volume',
    description:
      'Sistem pengenalan suara berbasis deep learning untuk autentikasi speaker dan command recognition hands-free.',
    tags: ['Speech AI', 'Deep Learning', 'Python'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'binus',
    degree: 'Bachelor of Computer Science',
    period: '2023 — 2027',
    institution: 'BINUS University',
    description:
      'Sedang mengembangkan thesis proposal di bidang Data Science & Machine Learning.',
    isCurrent: true,
    coursework: [
      'OOP',
      'Data Structures',
      'Algorithms',
      'DBMS',
      'Machine Learning',
      'Computer Vision',
      'Deep Learning',
      'Network Security',
    ],
  },
  {
    id: 'smkn7',
    degree: 'Software Engineering',
    period: '2020 — 2023',
    institution: 'SMKN 7 Samarinda',
    description:
      'Pendidikan vokasi software engineering — fondasi kuat dalam programming, web development, dan problem-solving teknis.',
    isCurrent: false,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'dicoding-ml',
    issuer: 'Dicoding',
    name: 'Belajar Machine Learning untuk Pemula',
    note: 'Beginner · 90 hours · Issued 24 Oct 2026 · ID MEPJM9JJ6P3V',
    category: 'programming-data',
    href: 'https://www.dicoding.com/certificates/MEPJM9JJ6P3V',
    actionLabel: 'View Credential',
  },
  {
    id: 'dicoding-python',
    issuer: 'Dicoding',
    name: 'Memulai Pemrograman dengan Python',
    note: 'Beginner · 60 hours · Issued 24 Oct 2026 · ID 72ZDM085JZYW',
    category: 'programming-data',
    href: 'https://www.dicoding.com/certificates/72ZDM085JZYW',
    actionLabel: 'View Credential',
  },
  {
    id: 'dicoding-aws-genai',
    issuer: 'Dicoding',
    name: 'Belajar Dasar Cloud dan Gen AI di AWS',
    note: 'Beginner · 13 hours · Issued 23 Oct 2026 · ID 98XW854N0PM3',
    category: 'cloud-ai',
    href: 'https://www.dicoding.com/certificates/98XW854N0PM3',
    actionLabel: 'View Credential',
  },
  {
    id: 'hacktiv8-ai',
    issuer: 'Hacktiv8',
    name: 'AI Productivity and AI API Integration for Developers',
    note: 'Issued 15 May 2026',
    category: 'cloud-ai',
    href: 'https://students.hacktiv8.com/certificates/2acd0b41-25e1-4294-88f2-2d8a8e06e1b6',
    actionLabel: 'View Credential',
  },
  {
    id: 'dicoding-azure-genai',
    issuer: 'Dicoding',
    name: 'Membangun Aplikasi Gen AI dengan Microsoft Azure',
    note: 'Intermediate · 8 hours · Issued 16 Apr 2026 · ID 0LZ0Y4OG3X65',
    category: 'cloud-ai',
    href: 'https://www.dicoding.com/certificates/0LZ0Y4OG3X65',
    actionLabel: 'View Credential',
  },
  {
    id: 'ms-fabric',
    issuer: 'Microsoft / Dicoding',
    name: 'Learning Data Science Applications with Microsoft Fabric',
    note: 'Issued 2026',
    category: 'programming-data',
    href: 'https://www.dicoding.com/certificates/QLZ96JY47Z5D',
    actionLabel: 'View Credential',
  },
  {
    id: 'aws-educate',
    issuer: 'Amazon Web Services',
    name: 'AWS Educate Introduction to Cloud 101 — Training Badge',
    note: 'Issued via Credly',
    category: 'cloud-ai',
    href: 'https://www.credly.com/badges/d5078e30-1c38-478c-a923-325f8927cdbb/linked_in_profile',
    actionLabel: 'View Credential',
  },
  {
    id: 'toefl',
    issuer: 'Englishvit / ETS TOEFL ITP Standard',
    name: 'TOEFL Certificate of Achievement',
    note: 'Total Score: 427 · 22 September 2023 · No. EV/TO3/09/2023/0993',
    category: 'achievements',
    downloadFile: '/TOEFL-Certificate-Allenanda_Sheva.pdf',
    actionLabel: 'Download Certificate',
  },
  {
    id: 'icpc',
    issuer: 'ICPC / Indonesia National Contest',
    name: 'Participant — International Collegiate Programming Contest (ICPC) INC',
    note: 'Issued 2024',
    category: 'achievements',
    actionLabel: 'Credential link coming soon',
    disabled: true,
  },
  {
    id: 'binus-prc',
    issuer: 'BINUS University',
    name: 'Completion Certificate — Professional Readiness Camp',
    note: 'Issued 2025',
    category: 'achievements',
    actionLabel: 'Credential link coming soon',
    disabled: true,
  },
  {
    id: 'jupiter-cert',
    issuer: 'Jupiter IT Solutions',
    name: 'Internship Certificate — Software Engineer',
    note: 'Issued 2022',
    category: 'achievements',
    actionLabel: 'Credential link coming soon',
    disabled: true,
  },
  {
    id: 'aiesec',
    issuer: 'AIESEC',
    name: 'Certificate of Appreciation — Delegate for SDG: Level Up',
    note: 'Issued 2023',
    category: 'achievements',
    actionLabel: 'Credential link coming soon',
    disabled: true,
  },
];
