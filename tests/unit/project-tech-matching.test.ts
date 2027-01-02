import { describe, expect, it } from "vitest";

import {
  findMatchingProjectsForCategory,
  findMatchingProjectsForSkill,
  normalizeTechKey,
  resolveInitialTechnologyFilter,
} from "@/features/public/projects/tech-matching";

const SAMPLE_PROJECTS = [
  {
    id: "p1",
    name: "Dashboard Monitoring PTPN IV",
    slug: "dashboard-ptpn4",
    caseStudyVisibility: "public" as const,
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
  },
  {
    id: "p2",
    name: "Sistem HIMA ITSA",
    slug: "sistem-hima-itsa",
    caseStudyVisibility: "public" as const,
    technologies: ["Laravel", "MySQL", "Tailwind CSS"],
  },
];

describe("project technology matching helpers", () => {
  it("normalizes aliases across common web technologies", () => {
    expect(normalizeTechKey("React.js")).toBe(normalizeTechKey("React"));
    expect(normalizeTechKey("Prisma ORM")).toBe(normalizeTechKey("Prisma"));
    expect(normalizeTechKey("Tailwind CSS")).toBe(normalizeTechKey("TailwindCSS"));
    expect(normalizeTechKey("Next.js")).toBe("nextjs");
  });

  it("matches skills to projects and resolves canonical project technology name", () => {
    const reactMatch = findMatchingProjectsForSkill("React.js", SAMPLE_PROJECTS);
    const prismaMatch = findMatchingProjectsForSkill("Prisma ORM", SAMPLE_PROJECTS);
    const unknownMatch = findMatchingProjectsForSkill("MikroTik", SAMPLE_PROJECTS);

    expect(reactMatch.matchedTechName).toBe("React");
    expect(reactMatch.projects.map((p) => p.slug)).toEqual(["dashboard-ptpn4"]);

    expect(prismaMatch.matchedTechName).toBe("Prisma");
    expect(prismaMatch.projects).toHaveLength(1);

    expect(unknownMatch.matchedTechName).toBeNull();
    expect(unknownMatch.projects).toHaveLength(0);
  });

  it("collects unique projects across a skill category", () => {
    const matched = findMatchingProjectsForCategory(
      ["React.js", "Next.js", "Laravel"],
      SAMPLE_PROJECTS,
    );

    expect(matched.map((p) => p.slug)).toEqual(["dashboard-ptpn4", "sistem-hima-itsa"]);
  });

  it("resolves URL tech parameter case-insensitively and falls back to all", () => {
    const available = ["Laravel", "Next.js", "PostgreSQL", "React"];

    expect(resolveInitialTechnologyFilter("react.js", available)).toBe("React");
    expect(resolveInitialTechnologyFilter("postgresql", available)).toBe("PostgreSQL");
    expect(resolveInitialTechnologyFilter("UnknownTech", available)).toBe("all");
    expect(resolveInitialTechnologyFilter(undefined, available)).toBe("all");
  });
});

//
