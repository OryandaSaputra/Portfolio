import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";

export type ProjectSpecHighlight = {
  label: string;
  value: string;
};

type ProjectHighlightInput = {
  projectCategory: ProjectCategory | null;
  projectType: string | null;
  organization: string | null;
  role: string | null;
  keyFeatures: string[];
  technologies: string[];
  liveUrl: string | null;
  repositoryUrl: string | null;
  caseStudyVisibility: "public" | "limited" | "private";
};

function truncateSpecValue(value: string, maxLength = 34): string {
  const cleaned = value.replace(/\s+/g, " ").trim();

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  return `${cleaned.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildProjectSpecHighlights(input: ProjectHighlightInput): ProjectSpecHighlight[] {
  const categoryLabel = input.projectCategory
    ? PROJECT_CATEGORY_LABELS[input.projectCategory]
    : null;

  const contextValue = input.organization?.trim()
    ? truncateSpecValue(input.organization)
    : (categoryLabel ?? input.projectType?.trim() ?? "Aplikasi Web");

  const scopeValue =
    input.keyFeatures.length > 0
      ? `${input.keyFeatures.length} Fitur Utama`
      : input.role?.trim()
        ? truncateSpecValue(input.role)
        : input.projectType?.trim()
          ? truncateSpecValue(input.projectType)
          : "Full-Stack";

  const deliveryLabel = input.liveUrl
    ? "Live Produksi"
    : input.repositoryUrl
      ? "Kode Publik"
      : input.caseStudyVisibility === "limited"
        ? "Sistem Internal"
        : "Studi Kasus";

  const stackSummary =
    input.technologies.length > 0
      ? `${deliveryLabel} · ${input.technologies.length} Tech`
      : deliveryLabel;

  return [
    {
      label: input.organization?.trim() ? "Instansi / Konteks" : "Kategori",
      value: contextValue,
    },
    {
      label: input.keyFeatures.length > 0 ? "Cakupan Sistem" : "Peran",
      value: scopeValue,
    },
    {
      label: "Status & Stack",
      value: stackSummary,
    },
  ];
}

export function formatDisplayHost(liveUrl: string | null | undefined, slug: string): string {
  const fallback = `oryanda.my.id/projects/${slug}`;

  if (!liveUrl?.trim()) {
    return fallback;
  }

  try {
    const parsed = new URL(liveUrl.trim());
    const cleanHost = parsed.host.replace(/^www\./i, "");
    const cleanPath = parsed.pathname === "/" ? "" : parsed.pathname;

    return `${cleanHost}${cleanPath}`.slice(0, 48);
  } catch {
    return fallback;
  }
}
