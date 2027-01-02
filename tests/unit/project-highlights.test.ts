import { describe, expect, it } from "vitest";

import {
  buildProjectSpecHighlights,
  formatDisplayHost,
} from "@/features/public/projects/highlights";

describe("project highlights and browser frame helpers", () => {
  it("builds 3 spec boxes for a complete internship project", () => {
    const specs = buildProjectSpecHighlights({
      projectCategory: "magang",
      projectType: "Aplikasi Web Internal",
      organization: "PT. Perkebunan Nusantara IV Regional III",
      role: "Full-Stack Web Developer Intern",
      keyFeatures: ["Dashboard Grafik", "Impor Excel", "Ekspor PDF", "RBAC"],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
      liveUrl: null,
      repositoryUrl: null,
      caseStudyVisibility: "limited",
    });

    expect(specs).toHaveLength(3);
    expect(specs[0]?.label).toBe("Instansi / Konteks");
    expect(specs[0]?.value).toContain("PT. Perkebunan Nusantara IV");
    expect(specs[1]).toEqual({
      label: "Cakupan Sistem",
      value: "4 Fitur Utama",
    });
    expect(specs[2]).toEqual({
      label: "Status & Stack",
      value: "Sistem Internal · 4 Tech",
    });
  });

  it("provides clean fallback values when optional project fields are empty", () => {
    const specs = buildProjectSpecHighlights({
      projectCategory: "pribadi",
      projectType: null,
      organization: null,
      role: "Solo Engineer",
      keyFeatures: [],
      technologies: ["Next.js", "Drizzle ORM"],
      liveUrl: "https://www.oryanda.my.id",
      repositoryUrl: "https://github.com/OryandaSaputra/Portfolio",
      caseStudyVisibility: "public",
    });

    expect(specs).toEqual([
      { label: "Kategori", value: "Pribadi" },
      { label: "Peran", value: "Solo Engineer" },
      { label: "Status & Stack", value: "Live Produksi · 2 Tech" },
    ]);
  });

  it("formats display host safely and falls back to portfolio slug path", () => {
    expect(formatDisplayHost("https://www.oryanda.my.id/projects", "portfolio")).toBe(
      "oryanda.my.id/projects",
    );
    expect(formatDisplayHost("https://demo.example.com/", "demo")).toBe("demo.example.com");
    expect(formatDisplayHost(null, "sistem-hima")).toBe("oryanda.my.id/projects/sistem-hima");
    expect(formatDisplayHost("not-a-valid-url", "sistem-hima")).toBe(
      "oryanda.my.id/projects/sistem-hima",
    );
  });
});
