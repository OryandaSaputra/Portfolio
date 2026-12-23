"use server";

import { and, count, eq, ilike, max, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { AdminMutationResult } from "@/features/admin/content/types";
import { toNullableText } from "@/features/admin/content/utils";
import { createSlug, parseMultilineList } from "@/features/admin/projects/utils";
import {
  projectFormSchema,
  projectTechnologyOrderSchema,
  type ProjectFormValues,
} from "@/features/admin/projects/validation";
import { stripLeadingBullet } from "@/features/public/home/formatters";
import { requireAdmin } from "@/server/auth/guards";
import { PUBLIC_CACHE_TAGS, revalidatePublicPortfolioCache } from "@/server/cache";
import { db } from "@/server/db/client";
import { projectImages, projects, projectTechnologies, technologies } from "@/server/db/schema";

export type ProjectMutationResult =
  | {
      ok: true;
      message: string;
      projectId: string;
    }
  | {
      ok: false;
      message: string;
    };

function revalidateProjectPaths(projectSlugs: string[] = []) {
  revalidatePath("/admin/projects");
  revalidatePath("/admin/dashboard");

  revalidatePublicPortfolioCache({
    tags: [PUBLIC_CACHE_TAGS.home, PUBLIC_CACHE_TAGS.projects],
    paths: ["/", "/projects", "/sitemap.xml"],
    projectSlugs,
  });
}

function currentIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function buildProjectValues(input: ProjectFormValues) {
  return {
    projectType: toNullableText(input.projectType),
    projectCategory: input.projectCategory || null,
    organization: toNullableText(input.organization),
    shortDescription: input.shortDescription,
    fullDescription: toNullableText(input.fullDescription),
    background: toNullableText(input.background),
    problem: toNullableText(input.problem),
    solution: toNullableText(input.solution),
    role: toNullableText(input.role),
    keyFeatures: parseMultilineList(input.keyFeaturesText).map(stripLeadingBullet).filter(Boolean),
    challenges: toNullableText(input.challenges),
    learning: toNullableText(input.learning),
    repositoryUrl: toNullableText(input.repositoryUrl),
    liveUrl: toNullableText(input.liveUrl),
    documentationUrl: toNullableText(input.documentationUrl),
    startDate: toNullableText(input.startDate),
    endDate: toNullableText(input.endDate),
    status: input.status,
    caseStudyVisibility: input.caseStudyVisibility,
    isFeatured: input.isFeatured,
    displayOrder: input.displayOrder,
  };
}

export async function createProjectAction(
  input: ProjectFormValues,
): Promise<ProjectMutationResult> {
  await requireAdmin();

  const validation = projectFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message:
        validation.error.issues[0]?.message ??
        "Data proyek tidak valid. Periksa kembali formulir Anda.",
    };
  }

  const values = validation.data;
  const slug = createSlug(values.slug || values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama atau slug proyek tidak dapat dikonversi menjadi slug yang valid.",
    };
  }

  try {
    const [duplicate] = await db
      .select({
        id: projects.id,
      })
      .from(projects)
      .where(or(ilike(projects.name, values.name), eq(projects.slug, slug)))
      .limit(1);

    if (duplicate) {
      return {
        ok: false,
        message: "Proyek dengan nama atau slug ini sudah terdaftar.",
      };
    }

    const [created] = await db
      .insert(projects)
      .values({
        name: values.name,
        slug,
        ...buildProjectValues(values),
        publishedAt: values.status === "published" ? currentIsoDate() : null,
      })
      .returning({
        id: projects.id,
      });

    if (!created) {
      return {
        ok: false,
        message: "Gagal menambahkan proyek.",
      };
    }

    revalidateProjectPaths([slug]);

    return {
      ok: true,
      message: "Proyek berhasil ditambahkan.",
      projectId: created.id,
    };
  } catch (error) {
    console.error("Failed to create project.", error);

    return {
      ok: false,
      message: "Gagal menambahkan proyek. Silakan coba lagi.",
    };
  }
}

export async function updateProjectAction(
  id: string,
  input: ProjectFormValues,
): Promise<ProjectMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "ID proyek tidak valid.",
    };
  }

  const validation = projectFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message:
        validation.error.issues[0]?.message ??
        "Data proyek tidak valid. Periksa kembali formulir Anda.",
    };
  }

  const values = validation.data;
  const slug = createSlug(values.slug || values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama atau slug proyek tidak dapat dikonversi menjadi slug yang valid.",
    };
  }

  try {
    const [current] = await db
      .select({
        id: projects.id,
        slug: projects.slug,
        publishedAt: projects.publishedAt,
      })
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1);

    if (!current) {
      return {
        ok: false,
        message: "Proyek tidak ditemukan.",
      };
    }

    const duplicates = await db
      .select({
        id: projects.id,
      })
      .from(projects)
      .where(or(ilike(projects.name, values.name), eq(projects.slug, slug)))
      .limit(2);

    const duplicate = duplicates.find((record) => record.id !== id);

    if (duplicate) {
      return {
        ok: false,
        message: "Proyek dengan nama atau slug ini sudah terdaftar.",
      };
    }

    const publishedAt =
      values.status === "published" && !current.publishedAt
        ? currentIsoDate()
        : current.publishedAt;

    const updated = await db
      .update(projects)
      .set({
        name: values.name,
        slug,
        ...buildProjectValues(values),
        publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning({
        id: projects.id,
      });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Proyek tidak ditemukan.",
      };
    }

    revalidateProjectPaths([current.slug, slug]);
    revalidatePath(`/admin/projects/${id}/edit`);

    return {
      ok: true,
      message: "Perubahan proyek berhasil disimpan.",
      projectId: id,
    };
  } catch (error) {
    console.error("Failed to update project.", error);

    return {
      ok: false,
      message: "Gagal menyimpan perubahan proyek. Silakan coba lagi.",
    };
  }
}

export async function deleteProjectAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "ID proyek tidak valid.",
    };
  }

  try {
    const [imageUsage] = await db
      .select({
        total: count(),
      })
      .from(projectImages)
      .where(eq(projectImages.projectId, id));

    if ((imageUsage?.total ?? 0) > 0) {
      return {
        ok: false,
        message:
          "Hapus media proyek terlebih dahulu sebelum menghapus proyek ini melalui halaman Media Proyek.",
      };
    }

    await db.delete(projectTechnologies).where(eq(projectTechnologies.projectId, id));

    const [deleted] = await db.delete(projects).where(eq(projects.id, id)).returning({
      id: projects.id,
      slug: projects.slug,
    });

    if (!deleted) {
      return {
        ok: false,
        message: "Proyek tidak ditemukan.",
      };
    }

    revalidateProjectPaths([deleted.slug]);

    return {
      ok: true,
      message: "Proyek berhasil dihapus.",
    };
  } catch (error) {
    console.error("Failed to delete project.", error);

    return {
      ok: false,
      message: "Gagal menghapus proyek. Silakan coba lagi.",
    };
  }
}

export async function addProjectTechnologyAction(
  projectId: string,
  technologyId: string,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (
    !z.string().uuid().safeParse(projectId).success ||
    !z.string().uuid().safeParse(technologyId).success
  ) {
    return {
      ok: false,
      message: "ID proyek atau teknologi tidak valid.",
    };
  }

  try {
    const [projectRows, technologyRows, existing] = await Promise.all([
      db
        .select({
          id: projects.id,
          slug: projects.slug,
        })
        .from(projects)
        .where(eq(projects.id, projectId))
        .limit(1),

      db
        .select({
          id: technologies.id,
        })
        .from(technologies)
        .where(eq(technologies.id, technologyId))
        .limit(1),

      db
        .select({
          projectId: projectTechnologies.projectId,
        })
        .from(projectTechnologies)
        .where(
          and(
            eq(projectTechnologies.projectId, projectId),
            eq(projectTechnologies.technologyId, technologyId),
          ),
        )
        .limit(1),
    ]);

    const project = projectRows[0];

    if (!project) {
      return {
        ok: false,
        message: "Proyek tidak ditemukan.",
      };
    }

    if (technologyRows.length === 0) {
      return {
        ok: false,
        message: "Teknologi tidak ditemukan.",
      };
    }

    if (existing.length > 0) {
      return {
        ok: false,
        message: "Teknologi ini sudah ditambahkan ke proyek.",
      };
    }

    const [orderResult] = await db
      .select({
        maximum: max(projectTechnologies.displayOrder),
      })
      .from(projectTechnologies)
      .where(eq(projectTechnologies.projectId, projectId));

    const displayOrder = (orderResult?.maximum ?? -1) + 1;

    await db.insert(projectTechnologies).values({
      projectId,
      technologyId,
      displayOrder,
    });

    revalidateProjectPaths([project.slug]);
    revalidatePath(`/admin/projects/${projectId}/edit`);

    return {
      ok: true,
      message: "Teknologi berhasil ditambahkan ke proyek.",
    };
  } catch (error) {
    console.error("Failed to add project technology.", error);

    return {
      ok: false,
      message: "Gagal menambahkan teknologi ke proyek. Silakan coba lagi.",
    };
  }
}

export async function updateProjectTechnologyOrderAction(
  projectId: string,
  technologyId: string,
  displayOrder: number,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (
    !z.string().uuid().safeParse(projectId).success ||
    !z.string().uuid().safeParse(technologyId).success
  ) {
    return {
      ok: false,
      message: "ID proyek atau teknologi tidak valid.",
    };
  }

  const validation = projectTechnologyOrderSchema.safeParse({
    displayOrder,
  });

  if (!validation.success) {
    return {
      ok: false,
      message: validation.error.issues[0]?.message ?? "Urutan tampilan teknologi tidak valid.",
    };
  }

  try {
    const [updated, projectRows] = await Promise.all([
      db
        .update(projectTechnologies)
        .set({
          displayOrder: validation.data.displayOrder,
        })
        .where(
          and(
            eq(projectTechnologies.projectId, projectId),
            eq(projectTechnologies.technologyId, technologyId),
          ),
        )
        .returning({
          projectId: projectTechnologies.projectId,
        }),

      db
        .select({
          slug: projects.slug,
        })
        .from(projects)
        .where(eq(projects.id, projectId))
        .limit(1),
    ]);

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Relasi teknologi pada proyek tidak ditemukan.",
      };
    }

    const projectSlug = projectRows[0]?.slug;
    revalidateProjectPaths(projectSlug ? [projectSlug] : []);
    revalidatePath(`/admin/projects/${projectId}/edit`);

    return {
      ok: true,
      message: "Urutan teknologi berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Failed to update project technology order.", error);

    return {
      ok: false,
      message: "Gagal memperbarui urutan teknologi. Silakan coba lagi.",
    };
  }
}

export async function removeProjectTechnologyAction(
  projectId: string,
  technologyId: string,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (
    !z.string().uuid().safeParse(projectId).success ||
    !z.string().uuid().safeParse(technologyId).success
  ) {
    return {
      ok: false,
      message: "ID proyek atau teknologi tidak valid.",
    };
  }

  try {
    const [deleted, projectRows] = await Promise.all([
      db
        .delete(projectTechnologies)
        .where(
          and(
            eq(projectTechnologies.projectId, projectId),
            eq(projectTechnologies.technologyId, technologyId),
          ),
        )
        .returning({
          projectId: projectTechnologies.projectId,
        }),

      db
        .select({
          slug: projects.slug,
        })
        .from(projects)
        .where(eq(projects.id, projectId))
        .limit(1),
    ]);

    if (deleted.length === 0) {
      return {
        ok: false,
        message: "Relasi teknologi pada proyek tidak ditemukan.",
      };
    }

    const projectSlug = projectRows[0]?.slug;
    revalidateProjectPaths(projectSlug ? [projectSlug] : []);
    revalidatePath(`/admin/projects/${projectId}/edit`);

    return {
      ok: true,
      message: "Teknologi berhasil dihapus dari proyek.",
    };
  } catch (error) {
    console.error("Failed to remove project technology.", error);

    return {
      ok: false,
      message: "Gagal menghapus teknologi dari proyek. Silakan coba lagi.",
    };
  }
}
