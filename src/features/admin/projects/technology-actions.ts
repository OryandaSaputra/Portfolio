"use server";

import { count, eq, ilike, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { AdminMutationResult } from "@/features/admin/content/types";
import {
  technologyFormSchema,
  type TechnologyFormValues,
} from "@/features/admin/projects/validation";
import { createSlug } from "@/features/admin/projects/utils";
import { requireAdmin } from "@/server/auth/guards";
import { db } from "@/server/db/client";
import { projectTechnologies, technologies } from "@/server/db/schema";

function revalidateTechnologyPaths() {
  revalidatePath("/admin/projects");

  revalidatePath("/admin/projects/technologies");

  revalidatePath("/admin/dashboard");
}

export async function createTechnologyAction(
  input: TechnologyFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  const validation = technologyFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data teknologi tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;

  const slug = createSlug(values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama teknologi tidak dapat diubah menjadi alamat singkat yang valid.",
    };
  }

  try {
    const [duplicate] = await db
      .select({
        id: technologies.id,
      })
      .from(technologies)
      .where(or(ilike(technologies.name, values.name), eq(technologies.slug, slug)))
      .limit(1);

    if (duplicate) {
      return {
        ok: false,
        message: "Teknologi dengan nama atau alamat singkat tersebut sudah tersedia.",
      };
    }

    await db.insert(technologies).values({
      name: values.name,
      slug,
    });

    revalidateTechnologyPaths();

    return {
      ok: true,
      message: "Teknologi berhasil ditambahkan.",
    };
  } catch (error) {
    console.error("Failed to create technology.", error);

    return {
      ok: false,
      message: "Teknologi gagal ditambahkan. Silakan coba kembali.",
    };
  }
}

export async function updateTechnologyAction(
  id: string,
  input: TechnologyFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas teknologi tidak valid.",
    };
  }

  const validation = technologyFormSchema.safeParse(input);

  if (!validation.success) {
    return {
      ok: false,
      message: "Data teknologi tidak valid. Periksa kembali formulir lalu coba lagi.",
    };
  }

  const values = validation.data;

  const slug = createSlug(values.name);

  if (!slug) {
    return {
      ok: false,
      message: "Nama teknologi tidak dapat diubah menjadi alamat singkat yang valid.",
    };
  }

  try {
    const duplicates = await db
      .select({
        id: technologies.id,
      })
      .from(technologies)
      .where(or(ilike(technologies.name, values.name), eq(technologies.slug, slug)))
      .limit(2);

    const duplicate = duplicates.find((record) => record.id !== id);

    if (duplicate) {
      return {
        ok: false,
        message: "Teknologi dengan nama atau alamat singkat tersebut sudah tersedia.",
      };
    }

    const updated = await db
      .update(technologies)
      .set({
        name: values.name,
        slug,
        updatedAt: new Date(),
      })
      .where(eq(technologies.id, id))
      .returning({
        id: technologies.id,
      });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Teknologi tidak ditemukan.",
      };
    }

    revalidateTechnologyPaths();

    return {
      ok: true,
      message: "Teknologi berhasil diperbarui.",
    };
  } catch (error) {
    console.error("Failed to update technology.", error);

    return {
      ok: false,
      message: "Teknologi gagal diperbarui. Silakan coba kembali.",
    };
  }
}

export async function deleteTechnologyAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();

  if (!z.string().uuid().safeParse(id).success) {
    return {
      ok: false,
      message: "Identitas teknologi tidak valid.",
    };
  }

  try {
    const [usage] = await db
      .select({
        total: count(),
      })
      .from(projectTechnologies)
      .where(eq(projectTechnologies.technologyId, id));

    if ((usage?.total ?? 0) > 0) {
      return {
        ok: false,
        message: "Lepaskan teknologi ini dari seluruh proyek sebelum menghapusnya.",
      };
    }

    const deleted = await db.delete(technologies).where(eq(technologies.id, id)).returning({
      id: technologies.id,
    });

    if (deleted.length === 0) {
      return {
        ok: false,
        message: "Teknologi tidak ditemukan.",
      };
    }

    revalidateTechnologyPaths();

    return {
      ok: true,
      message: "Teknologi berhasil dihapus.",
    };
  } catch (error) {
    console.error("Failed to delete technology.", error);

    return {
      ok: false,
      message: "Teknologi gagal dihapus. Silakan coba kembali.",
    };
  }
}
