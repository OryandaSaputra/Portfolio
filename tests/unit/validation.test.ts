import { describe, expect, it } from "vitest";

import {
  projectFormSchema,
  projectTechnologyOrderSchema,
  technologyFormSchema,
} from "@/features/admin/projects/validation";
import { loginSchema, provisionAdminSchema } from "@/server/auth/validation";

function createValidProjectInput() {
  return {
    name: "Sistem Informasi Akademik",
    slug: "sistem-informasi-akademik",
    projectType: "Web Application",
    projectCategory: "magang" as const,
    organization: "PT Teknologi Nusantara",
    shortDescription:
      "Aplikasi web untuk mengelola data akademik, jadwal kuliah, dan penilaian secara terintegrasi.",
    fullDescription: "Deskripsi lengkap studi kasus proyek.",
    background: "",
    problem: "",
    solution: "",
    role: "Full-Stack Developer",
    keyFeaturesText: "Autentikasi RBAC\nDashboard Analitik",
    challenges: "",
    learning: "",
    repositoryUrl: "https://github.com/OryandaSaputra/Portfolio",
    liveUrl: "https://www.oryanda.my.id",
    documentationUrl: "",
    startDate: "2025-09-01",
    endDate: "2026-01-31",
    status: "published" as const,
    caseStudyVisibility: "public" as const,
    isFeatured: true,
    displayOrder: 1,
  };
}

describe("auth validation schemas", () => {
  it("normalizes and trims admin email on loginSchema", () => {
    const result = loginSchema.safeParse({
      email: "  Admin@Oryanda.MY.ID  ",
      password: "secret-password",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("admin@oryanda.my.id");
    }
  });

  it("rejects invalid email and empty password on loginSchema", () => {
    const result = loginSchema.safeParse({
      email: "bukan-email",
      password: "",
    });

    expect(result.success).toBe(false);
  });

  it("enforces minimum 14 characters password on provisionAdminSchema", () => {
    const thirteenChars = provisionAdminSchema.safeParse({
      email: "admin@oryanda.my.id",
      password: "a".repeat(13),
    });
    const fourteenChars = provisionAdminSchema.safeParse({
      email: "admin@oryanda.my.id",
      password: "a".repeat(14),
    });

    expect(thirteenChars.success).toBe(false);
    expect(fourteenChars.success).toBe(true);
  });
});

describe("project validation schemas", () => {
  it("accepts a valid project form payload", () => {
    const result = projectFormSchema.safeParse(createValidProjectInput());

    expect(result.success).toBe(true);
  });

  it("rejects when endDate is earlier than startDate", () => {
    const input = {
      ...createValidProjectInput(),
      startDate: "2026-02-01",
      endDate: "2026-01-15",
    };

    const result = projectFormSchema.safeParse(input);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path.includes("endDate"))).toBe(true);
    }
  });

  it("rejects impossible calendar dates and non-HTTP URLs", () => {
    const invalidDate = projectFormSchema.safeParse({
      ...createValidProjectInput(),
      startDate: "2026-02-30",
    });
    const invalidUrl = projectFormSchema.safeParse({
      ...createValidProjectInput(),
      liveUrl: "javascript:alert(1)",
    });

    expect(invalidDate.success).toBe(false);
    expect(invalidUrl.success).toBe(false);
  });

  it("validates technology name and non-negative display order", () => {
    expect(technologyFormSchema.safeParse({ name: "Next.js" }).success).toBe(true);
    expect(technologyFormSchema.safeParse({ name: "   " }).success).toBe(false);
    expect(projectTechnologyOrderSchema.safeParse({ displayOrder: 0 }).success).toBe(true);
    expect(projectTechnologyOrderSchema.safeParse({ displayOrder: -1 }).success).toBe(false);
  });
});
