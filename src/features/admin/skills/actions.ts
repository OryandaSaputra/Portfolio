"use server";

import { and, count, eq, ilike, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { AdminMutationResult } from "@/features/admin/content/types";
import { toNullableText } from "@/features/admin/content/utils";
import {
  skillCategoryFormSchema,
  skillFormSchema,
  type SkillCategoryFormValues,
  type SkillFormValues,
} from "@/features/admin/skills/validation";
import { requireAdmin } from "@/server/auth/guards";
import { db } from "@/server/db/client";
import { skillCategories, skills } from "@/server/db/schema";

function revalidateSkillsPaths() {
  revalidatePath("/admin/skills");
  revalidatePath("/admin/dashboard");
}

function createCategorySlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export async function createSkillCategoryAction(
  input: SkillCategoryFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  const validation = skillCategoryFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data kategori keahlian tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;
  const slug = createCategorySlug(values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama kategori tidak dapat diubah menjadi alamat singkat yang valid.",
    };
  }

  try {
    const [duplicate] = await db
      .select({
        id: skillCategories.id,
      })
      .from(skillCategories)
      .where(or(ilike(skillCategories.name, values.name), eq(skillCategories.slug, slug)))
      .limit(1);

    if (duplicate) {
      return {
        ok: false,
        message: "Kategori keahlian dengan nama atau alamat singkat tersebut sudah tersedia.",
      };
    }

    await db.insert(skillCategories).values({
      name: values.name,
      slug,
      displayOrder: values.displayOrder,
      isVisible: values.isVisible,
    });

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Kategori keahlian berhasil ditambahkan.",
    };
  } catch (error) {
    console.error("Failed to create skill category.", error);

    return {
      ok: false,
      message: "Kategori keahlian gagal ditambahkan. Silakan coba kembali.",
    };
  }
}

export async function updateSkillCategoryAction(
  id: string,
  input: SkillCategoryFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas kategori keahlian tidak valid.",
    };
  }

  const validation = skillCategoryFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data kategori keahlian tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;
  const slug = createCategorySlug(values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama kategori tidak dapat diubah menjadi alamat singkat yang valid.",
    };
  }

  try {
    const duplicates = await db
      .select({
        id: skillCategories.id,
      })
      .from(skillCategories)
      .where(or(ilike(skillCategories.name, values.name), eq(skillCategories.slug, slug)))
      .limit(2);

    const duplicate = duplicates.find((category) => category.id !== id);

    if (duplicate) {
      return {
        ok: false,
        message: "Kategori keahlian dengan nama atau alamat singkat tersebut sudah tersedia.",
      };
    }

    const updated = await db
      .update(skillCategories)
      .set({
        name: values.name,
        slug,
        displayOrder: values.displayOrder,
        isVisible: values.isVisible,
        updatedAt: new Date(),
      })
      .where(eq(skillCategories.id, id))
      .returning({
        id: skillCategories.id,
      });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Kategori keahlian tidak ditemukan.",
      };
    }

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Kategori keahlian berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Failed to update skill category.", error);

    return {
      ok: false,
      message: "Kategori keahlian gagal diperbarui. Silakan coba kembali.",
    };
  }
}

export async function deleteSkillCategoryAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas kategori keahlian tidak valid.",
    };
  }

  try {
    const [result] = await db
      .select({
        total: count(),
      })
      .from(skills)
      .where(eq(skills.categoryId, id));

    if ((result?.total ?? 0) > 0) {
      return {
        ok: false,
        message:
          "Pindahkan atau hapus seluruh keahlian dalam kategori ini sebelum menghapus kategorinya.",
      };
    }

    const deleted = await db.delete(skillCategories).where(eq(skillCategories.id, id)).returning({
      id: skillCategories.id,
    });

    if (deleted.length === 0) {
      return {
        ok: false,
        message: "Kategori keahlian tidak ditemukan.",
      };
    }

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Kategori keahlian berhasil dihapus.",
    };
  } catch (error) {
    console.error("Failed to delete skill category.", error);

    return {
      ok: false,
      message: "Kategori keahlian gagal dihapus. Silakan coba kembali.",
    };
  }
}

export async function createSkillAction(input: SkillFormValues): Promise<AdminMutationResult> {
  await requireAdmin();

  const validation = skillFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data keahlian tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;

  try {
    const [category] = await db
      .select({
        id: skillCategories.id,
      })
      .from(skillCategories)
      .where(eq(skillCategories.id, values.categoryId))
      .limit(1);

    if (!category) {
      return {
        ok: false,
        message: "Kategori keahlian yang dipilih tidak tersedia.",
      };
    }

    const [duplicate] = await db
      .select({
        id: skills.id,
      })
      .from(skills)
      .where(and(eq(skills.categoryId, values.categoryId), ilike(skills.name, values.name)))
      .limit(1);

    if (duplicate) {
      return {
        ok: false,
        message: "Keahlian ini sudah tersedia dalam kategori yang dipilih.",
      };
    }

    await db.insert(skills).values({
      categoryId: values.categoryId,
      name: values.name,
      icon: toNullableText(values.icon),
      displayOrder: values.displayOrder,
      isVisible: values.isVisible,
    });

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Keahlian berhasil ditambahkan.",
    };
  } catch (error) {
    console.error("Failed to create skill.", error);

    return {
      ok: false,
      message: "Keahlian gagal ditambahkan. Silakan coba kembali.",
    };
  }
}

export async function updateSkillAction(
  id: string,
  input: SkillFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas keahlian tidak valid.",
    };
  }

  const validation = skillFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data keahlian tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;

  try {
    const [category] = await db
      .select({
        id: skillCategories.id,
      })
      .from(skillCategories)
      .where(eq(skillCategories.id, values.categoryId))
      .limit(1);

    if (!category) {
      return {
        ok: false,
        message: "Kategori keahlian yang dipilih tidak tersedia.",
      };
    }

    const duplicates = await db
      .select({
        id: skills.id,
      })
      .from(skills)
      .where(and(eq(skills.categoryId, values.categoryId), ilike(skills.name, values.name)))
      .limit(2);

    const duplicate = duplicates.find((skill) => skill.id !== id);

    if (duplicate) {
      return {
        ok: false,
        message: "Keahlian ini sudah tersedia dalam kategori yang dipilih.",
      };
    }

    const updated = await db
      .update(skills)
      .set({
        categoryId: values.categoryId,
        name: values.name,
        icon: toNullableText(values.icon),
        displayOrder: values.displayOrder,
        isVisible: values.isVisible,
        updatedAt: new Date(),
      })
      .where(eq(skills.id, id))
      .returning({
        id: skills.id,
      });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Keahlian tidak ditemukan.",
      };
    }

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Keahlian berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Failed to update skill.", error);

    return {
      ok: false,
      message: "Keahlian gagal diperbarui. Silakan coba kembali.",
    };
  }
}

export async function deleteSkillAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas keahlian tidak valid.",
    };
  }

  try {
    const deleted = await db.delete(skills).where(eq(skills.id, id)).returning({
      id: skills.id,
    });

    if (deleted.length === 0) {
      return {
        ok: false,
        message: "Keahlian tidak ditemukan.",
      };
    }

    revalidateSkillsPaths();

    return {
      ok: true,
      message: "Keahlian berhasil dihapus.",
    };
  } catch (error) {
    console.error("Failed to delete skill.", error);

    return {
      ok: false,
      message: "Keahlian gagal dihapus. Silakan coba kembali.",
    };
  }
}
