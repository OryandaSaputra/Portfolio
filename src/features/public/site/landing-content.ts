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
    about: 1,
    education: 2,
    experience: 3,
    projects: 4,
    skills: 5,
    certifications: 6,
    contact: 7,
  },
  hero: {
    headline: "Mengembangkan Aplikasi Web dan Sistem Informasi untuk Kebutuhan Operasional.",
    introduction:
      "Lulusan D4 Teknik Informatika dengan pengalaman magang dalam pengembangan aplikasi web internal, dashboard monitoring, visualisasi data, serta sistem pengelolaan alur kerja yang terstruktur dan efisien.",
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
    index: "01 / PROFIL",
    title: "Mengembangkan solusi digital dengan pendekatan yang terstruktur.",
    description:
      "Saya merupakan lulusan D4 Teknik Informatika yang berfokus pada pengembangan aplikasi web, sistem informasi, dan pengelolaan data.",
    linkLabel: "Lihat Perjalanan Saya",
    linkHref: "#experience",
  },
  projects: {
    visible: true,
    eyebrow: "Proyek pilihan",
    index: "04 / PORTOFOLIO",
    title: "Proyek yang menunjukkan kemampuan dalam membangun solusi nyata.",
    description:
      "Beberapa aplikasi dan sistem informasi yang dikembangkan untuk menjawab kebutuhan operasional, pengelolaan data, dan pengalaman pengguna.",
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
    title: "Perjalanan profesional.",
    description:
      "Pengalaman kerja dan kegiatan organisasi yang membentuk kompetensi serta kesiapan profesional saya.",
  },
  skills: {
    visible: true,
    eyebrow: "Keahlian & Perangkat",
    index: "05 / KEAHLIAN",
    title: "Kompetensi teknis untuk membangun solusi digital.",
    description:
      "Kemampuan teknis dikelompokkan berdasarkan bidang pengembangan, perangkat, basis data, dan kebutuhan implementasi aplikasi.",
  },
  education: {
    visible: true,
    eyebrow: "Latar Belakang Pendidikan",
    index: "02 / PENDIDIKAN",
    title: "Landasan akademik di bidang Teknik Informatika.",
  },
  certifications: {
    visible: true,
    eyebrow: "Dokumen & Kredensial",
    index: "06 / KREDENSIAL",
    title: "Sertifikat & Sertifikasi.",
    description:
      "Kumpulan sertifikat pelatihan, kursus, dan partisipasi serta sertifikasi kompetensi profesional.",
  },
  contact: {
    visible: true,
    eyebrow: "Punya ide atau rencana proyek?",
    title: "Terbuka untuk peluang profesional dan kolaborasi.",
    description:
      "Saya terbuka untuk kesempatan kerja, kolaborasi, maupun diskusi terkait pengembangan aplikasi web dan sistem informasi.",
    buttonLabel: "Hubungi Saya",
    buttonDescription: "Kirim email untuk membahas peluang kerja atau kolaborasi.",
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
    const merged = {
      ...DEFAULT_LANDING_PAGE_CONTENT[key],
      ...(isRecord(candidate) ? candidate : {}),
    } as LandingPageContent[K] & Record<string, unknown>;

    // Migrate the previous built-in editorial indices to the approved Image 1 order.
    const legacyIndices: Partial<Record<LandingSectionKey, string>> = {
      projects: "01 / PORTOFOLIO",
      about: "02 / PROFIL",
      experience: "03 / PENGALAMAN",
      skills: "04 / KEMAMPUAN",
      education: "05 / PENDIDIKAN",
      certifications: "06 / KREDENSIAL",
    };
    if (
      key in legacyIndices &&
      isRecord(candidate) &&
      candidate.index === legacyIndices[key as LandingSectionKey]
    ) {
      const defaultIndex = (
        DEFAULT_LANDING_PAGE_CONTENT as unknown as Record<string, { index?: string }>
      )[String(key)]?.index;
      if (defaultIndex) merged.index = defaultIndex;
    }

    // Update only copy that still exactly matches the previous built-in defaults.
    // Owner-authored CMS copy is preserved.
    const legacyCopy: Record<string, Record<string, string>> = {
      hero: {
        headline: "Membangun Aplikasi Web, Sistem Informasi, dan Solusi Digital.",
        introduction:
          "Saya mengembangkan solusi digital yang membantu organisasi mengelola alur kerja, data, dan aktivitas operasional secara lebih terstruktur.",
      },
      about: {
        title: "Lebih dari sekadar pekerjaan.",
        description:
          "Mengenal sudut pandang, rasa ingin tahu, dan prinsip yang membentuk cara saya merancang serta mengembangkan solusi digital.",
      },
      projects: {
        title: "Gagasan yang diwujudkan.",
        description:
          "Pilihan proyek yang menunjukkan proses berpikir, kemampuan teknis, dan solusi yang saya kembangkan.",
      },
      experience: {
        title: "Perjalanan yang dibentuk oleh pengalaman.",
        description:
          "Pengalaman kerja dan kegiatan organisasi disusun dalam satu linimasa agar perjalanan profesional mudah ditelusuri.",
      },
      skills: {
        title: "Bekal untuk menghasilkan karya bermakna.",
        description:
          "Keahlian dikelompokkan berdasarkan bidang dan konteks penggunaannya. Tanpa persentase yang dibuat-buat, hanya kemampuan dan perangkat yang digunakan dalam pekerjaan.",
      },
      education: {
        title: "Landasan untuk terus berkembang.",
      },
      certifications: {
        title: "Sertifikat dan Sertifikasi",
      },
      contact: {
        title: "Mari wujudkan sesuatu yang bermakna.",
        description:
          "Saya terbuka untuk berdiskusi, berkolaborasi, dan menjajaki kesempatan untuk membangun solusi digital yang bermanfaat.",
        buttonLabel: "Kirim Pesan",
      },
    };
    const previousCopy = legacyCopy[String(key)];
    if (previousCopy && isRecord(candidate)) {
      const defaultSection = (
        DEFAULT_LANDING_PAGE_CONTENT as unknown as Record<string, Record<string, unknown>>
      )[String(key)];
      for (const [field, legacyValue] of Object.entries(previousCopy)) {
        if (candidate[field] === legacyValue) {
          const replacement = defaultSection?.[field];
          if (typeof replacement === "string") merged[field] = replacement;
        }
      }
    }

    return merged as LandingPageContent[K];
  }

  return {
    sectionOrder: (() => {
      const orderSource = isRecord(source.sectionOrder) ? source.sectionOrder : {};
      const keys: LandingSectionKey[] = [
        "about",
        "education",
        "experience",
        "projects",
        "skills",
        "certifications",
        "contact",
      ];
      const previousDefault: Record<LandingSectionKey, number> = {
        projects: 1,
        about: 2,
        experience: 3,
        skills: 4,
        education: 5,
        certifications: 6,
        contact: 7,
      };
      const isPreviousDefault = Object.keys(previousDefault).every(
        (key) => orderSource[key] === previousDefault[key as LandingSectionKey],
      );

      return Object.fromEntries(
        keys.map((key) => {
          const candidate = orderSource[key];
          const fallback = DEFAULT_LANDING_PAGE_CONTENT.sectionOrder[key];
          return [
            key,
            !isPreviousDefault &&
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
