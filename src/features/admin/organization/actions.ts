"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { AdminMutationResult } from "@/features/admin/content/types";
import { multilineTextToList, toNullableText } from "@/features/admin/content/utils";
import {
  organizationFormSchema,
  type OrganizationFormValues,
} from "@/features/admin/organization/validation";
import { stripLeadingBullet } from "@/features/public/home/formatters";
import { requireAdmin } from "@/server/auth/guards";
import { PUBLIC_CACHE_TAGS, revalidatePublicPortfolioCache } from "@/server/cache";
import { db } from "@/server/db/client";
import { organizationExperiences } from "@/server/db/schema";

function revalidateOrganizationPaths() {
  revalidatePath("/admin/organizations");
  revalidatePath("/admin/dashboard");

  revalidatePublicPortfolioCache({
    tags: [PUBLIC_CACHE_TAGS.home],
    paths: ["/"],
  });
}

function buildValues(input: OrganizationFormValues) {
  return {
    organization: input.organization,
    position: input.position,
    startDate: input.startDate,
    endDate: input.isCurrent ? null : toNullableText(input.endDate),
    isCurrent: input.isCurrent,
    description: toNullableText(input.description),
    responsibilities: multilineTextToList(input.responsibilitiesText)
      .map(stripLeadingBullet)
      .filter(Boolean),
    displayOrder: input.displayOrder,
    isVisible: input.isVisible,
  };
}

export async function createOrganizationAction(
  input: OrganizationFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();
  const validation = organizationFormSchema.safeParse(input);
  if (!validation.success) {
    return {
      ok: false,
      message: validation.error.issues[0]?.message ?? "Data pengalaman organisasi tidak valid.",
    };
  }

  try {
    await db.insert(organizationExperiences).values(buildValues(validation.data));
    revalidateOrganizationPaths();
    return { ok: true, message: "Pengalaman organisasi berhasil ditambahkan." };
  } catch (error) {
    console.error("Failed to create organization experience.", error);
    return { ok: false, message: "Gagal menambahkan pengalaman organisasi." };
  }
}

export async function updateOrganizationAction(
  id: string,
  input: OrganizationFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();
  if (!z.string().uuid().safeParse(id).success) {
    return { ok: false, message: "ID organisasi tidak valid." };
  }

  const validation = organizationFormSchema.safeParse(input);
  if (!validation.success) {
    return {
      ok: false,
      message: validation.error.issues[0]?.message ?? "Data pengalaman organisasi tidak valid.",
    };
  }

  try {
    const updated = await db
      .update(organizationExperiences)
      .set({ ...buildValues(validation.data), updatedAt: new Date() })
      .where(eq(organizationExperiences.id, id))
      .returning({ id: organizationExperiences.id });

    if (updated.length === 0) {
      return { ok: false, message: "Pengalaman organisasi tidak ditemukan." };
    }
    revalidateOrganizationPaths();
    return { ok: true, message: "Pengalaman organisasi berhasil diperbarui." };
  } catch (error) {
    console.error("Failed to update organization experience.", error);
    return { ok: false, message: "Gagal memperbarui pengalaman organisasi." };
  }
}

export async function deleteOrganizationAction(id: string): Promise<AdminMutationResult> {
  await requireAdmin();
  if (!z.string().uuid().safeParse(id).success) {
    return { ok: false, message: "ID organisasi tidak valid." };
  }

  try {
    const deleted = await db
      .delete(organizationExperiences)
      .where(eq(organizationExperiences.id, id))
      .returning({ id: organizationExperiences.id });

    if (deleted.length === 0) {
      return { ok: false, message: "Pengalaman organisasi tidak ditemukan." };
    }
    revalidateOrganizationPaths();
    return { ok: true, message: "Pengalaman organisasi berhasil dihapus." };
  } catch (error) {
    console.error("Failed to delete organization experience.", error);
    return { ok: false, message: "Gagal menghapus pengalaman organisasi." };
  }
}
