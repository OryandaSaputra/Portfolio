export const PROJECT_CATEGORIES = ["magang", "akademik", "pribadi", "freelance"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  magang: "Magang",
  akademik: "Akademik",
  pribadi: "Pribadi",
  freelance: "Freelance",
};
