export type LandingSectionKey =
  "projects" | "about" | "experience" | "skills" | "education" | "certifications" | "contact";

export type LandingPageContent = {
  sectionOrder: Record<LandingSectionKey, number>;
  hero: {
    headline: string;
    introduction: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    primaryCtaDescription: string;
    cvCtaLabel: string;
    cvCtaDescription: string;
    emailCtaLabel: string;
    emailCtaDescription: string;
    focusLabel: string;
  };
  about: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    linkLabel: string;
    linkHref: string;
  };
  projects: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyNote: string;
    allProjectsLabel: string;
    allProjectsDescription: string;
  };
  experience: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
    description: string;
  };
  skills: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
    description: string;
  };
  education: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
  };
  certifications: {
    visible: boolean;
    eyebrow: string;
    index: string;
    title: string;
    description: string;
  };
  contact: {
    visible: boolean;
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonDescription: string;
    socialLabel: string;
  };
};

export const DEFAULT_LANDING_PAGE_CONTENT: LandingPageContent = {
  sectionOrder: {
    projects: 1,
    about: 2,
    experience: 3,
    skills: 4,
    education: 5,
    certifications: 6,
    contact: 7,
  },
  hero: {
    headline: "Membangun Aplikasi Web, Sistem Informasi, dan Solusi Digital.",
    introduction:
      "Saya mengembangkan solusi digital yang membantu organisasi mengelola alur kerja, data, dan aktivitas operasional secara lebih terstruktur.",
    primaryCtaLabel: "Lihat Proyek",
    primaryCtaHref: "#projects",
    primaryCtaDescription: "Buka daftar karya, peran, dan teknologi yang pernah saya kerjakan.",
    cvCtaLabel: "Lihat / Unduh CV",
    cvCtaDescription: "Buka atau simpan dokumen riwayat hidup saya dalam format PDF.",
    emailCtaLabel: "Kirim Email",
    emailCtaDescription: "Hubungi saya melalui email untuk pertanyaan atau peluang kerja sama.",
    focusLabel: "Fokus Saat Ini",
  },
  about: {
    visible: true,
    eyebrow: "Tentang Saya",
    index: "02 / PROFIL",
    title: "Lebih dari sekadar pekerjaan.",
    description:
      "Mengenal sudut pandang, rasa ingin tahu, dan prinsip yang membentuk cara saya merancang serta mengembangkan solusi digital.",
    linkLabel: "Lihat Perjalanan Saya",
    linkHref: "#experience",
  },
  projects: {
    visible: true,
    eyebrow: "Proyek pilihan",
    index: "01 / PORTOFOLIO",
    title: "Gagasan yang diwujudkan.",
    description:
      "Pilihan proyek yang menunjukkan proses berpikir, kemampuan teknis, dan solusi yang saya kembangkan.",
    emptyTitle: "Proyek yang sedang disiapkan.",
    emptyDescription:
      "Bagian ini akan menampilkan karya, proses, dan kontribusi pada proyek yang telah dipublikasikan.",
    emptyNote:
      "Belum ada proyek yang dipublikasikan. Proyek akan muncul di sini setelah statusnya diatur menjadi Terbit melalui panel administrasi.",
    allProjectsLabel: "Lihat seluruh proyek",
    allProjectsDescription: "Buka katalog untuk melihat seluruh proyek yang sudah diterbitkan.",
  },
  experience: {
    visible: true,
    eyebrow: "Perjalanan Profesional",
    index: "03 / PENGALAMAN",
    title: "Perjalanan yang dibentuk oleh pengalaman.",
    description:
      "Pengalaman kerja dan kegiatan organisasi disusun dalam satu linimasa agar perjalanan profesional mudah ditelusuri.",
  },
  skills: {
    visible: true,
    eyebrow: "Keahlian & Perangkat",
    index: "04 / KEMAMPUAN",
    title: "Bekal untuk menghasilkan karya bermakna.",
    description:
      "Keahlian dikelompokkan berdasarkan bidang dan konteks penggunaannya. Tanpa persentase yang dibuat-buat, hanya kemampuan dan perangkat yang digunakan dalam pekerjaan.",
  },
  education: {
    visible: true,
    eyebrow: "Latar Belakang Pendidikan",
    index: "05 / PENDIDIKAN",
    title: "Landasan untuk terus berkembang.",
  },
  certifications: {
    visible: true,
    eyebrow: "Dokumen & Kredensial",
    index: "06 / KREDENSIAL",
    title: "Sertifikat dan Sertifikasi",
    description:
      "Kumpulan sertifikat pelatihan, kursus, dan partisipasi serta sertifikasi kompetensi profesional.",
  },
  contact: {
    visible: true,
    eyebrow: "Punya ide atau rencana proyek?",
    title: "Mari wujudkan sesuatu yang bermakna.",
    description:
      "Saya terbuka untuk berdiskusi, berkolaborasi, dan menjajaki kesempatan untuk membangun solusi digital yang bermanfaat.",
    buttonLabel: "Kirim Pesan",
    buttonDescription: "Tombol ini membuka aplikasi email agar Anda dapat mengirim pesan langsung.",
    socialLabel: "Temukan Saya di Platform Lain",
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function mergeLandingPageContent(value: unknown): LandingPageContent {
  const source = isRecord(value) ? value : {};

  function section<K extends keyof LandingPageContent>(key: K): LandingPageContent[K] {
    const candidate = source[key];
    return {
      ...DEFAULT_LANDING_PAGE_CONTENT[key],
      ...(isRecord(candidate) ? candidate : {}),
    } as LandingPageContent[K];
  }

  return {
    sectionOrder: (() => {
      const orderSource = isRecord(source.sectionOrder) ? source.sectionOrder : {};
      const keys: LandingSectionKey[] = [
        "projects",
        "about",
        "experience",
        "skills",
        "education",
        "certifications",
        "contact",
      ];
      return Object.fromEntries(
        keys.map((key) => {
          const candidate = orderSource[key];
          const fallback = DEFAULT_LANDING_PAGE_CONTENT.sectionOrder[key];
          return [
            key,
            typeof candidate === "number" &&
            Number.isInteger(candidate) &&
            candidate >= 1 &&
            candidate <= 7
              ? candidate
              : fallback,
          ];
        }),
      ) as Record<LandingSectionKey, number>;
    })(),
    hero: section("hero"),
    about: section("about"),
    projects: section("projects"),
    experience: section("experience"),
    skills: section("skills"),
    education: section("education"),
    certifications: section("certifications"),
    contact: section("contact"),
  };
}
