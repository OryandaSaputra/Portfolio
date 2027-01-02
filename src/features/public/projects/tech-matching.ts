export type TechProofProject = {
  id: string;
  name: string;
  slug: string;
  caseStudyVisibility: "public" | "limited" | "private";
  technologies: string[];
};

const TECH_ALIASES: Record<string, string> = {
  reactjs: "react",
  nextjs: "nextjs",
  inertiajs: "inertia",
  nodejs: "nodejs",
  vuejs: "vue",
  prismaorm: "prisma",
  drizzleorm: "drizzle",
  tailwindcss: "tailwind",
  shadcnui: "shadcn",
  authjs: "authjs",
  nextauth: "authjs",
  postgres: "postgresql",
  postgresql: "postgresql",
  typescript: "typescript",
  ts: "typescript",
  javascript: "javascript",
  js: "javascript",
};

export function normalizeTechKey(value: string): string {
  const compact = value
    .trim()
    .toLowerCase()
    .replace(/\.js\b/g, "js")
    .replace(/[^a-z0-9]+/g, "");

  return TECH_ALIASES[compact] ?? compact;
}

export function findMatchingTechnologyName(
  skillName: string,
  availableTechnologies: string[],
): string | null {
  const targetKey = normalizeTechKey(skillName);

  if (!targetKey) {
    return null;
  }

  for (const technology of availableTechnologies) {
    if (normalizeTechKey(technology) === targetKey) {
      return technology;
    }
  }

  return null;
}

export function findMatchingProjectsForSkill<T extends TechProofProject>(
  skillName: string,
  projects: T[],
): { matchedTechName: string | null; projects: T[] } {
  const targetKey = normalizeTechKey(skillName);

  if (!targetKey) {
    return { matchedTechName: null, projects: [] };
  }

  let matchedTechName: string | null = null;
  const matchedProjects: T[] = [];

  for (const project of projects) {
    const matched = project.technologies.find((tech) => normalizeTechKey(tech) === targetKey);

    if (matched) {
      if (!matchedTechName) {
        matchedTechName = matched;
      }
      matchedProjects.push(project);
    }
  }

  return {
    matchedTechName,
    projects: matchedProjects,
  };
}

export function findMatchingProjectsForCategory<T extends TechProofProject>(
  skillNames: string[],
  projects: T[],
): T[] {
  const skillKeys = new Set(skillNames.map(normalizeTechKey).filter(Boolean));

  if (skillKeys.size === 0) {
    return [];
  }

  return projects.filter((project) =>
    project.technologies.some((tech) => skillKeys.has(normalizeTechKey(tech))),
  );
}

export function resolveInitialTechnologyFilter(
  requestedTech: string | undefined,
  availableTechnologies: string[],
): string {
  const trimmed = requestedTech?.trim();

  if (!trimmed || trimmed.toLowerCase() === "all") {
    return "all";
  }

  return findMatchingTechnologyName(trimmed, availableTechnologies) ?? "all";
}

//
