export const PROJECT_CATEGORIES = ["magang", "akademik", "pribadi", "freelance"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export function isProjectCategory(value: unknown): value is ProjectCategory {
  return (
    typeof value === "string" &&
    (PROJECT_CATEGORIES as readonly string[]).includes(value)
  );
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  magang: "Magang",
  akademik: "Akademik",
  pribadi: "Pribadi",
  freelance: "Freelance",
};