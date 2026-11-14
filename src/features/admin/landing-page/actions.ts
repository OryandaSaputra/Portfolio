"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import type { AdminMutationResult } from "@/features/admin/content/types";
import {
  landingPageContentSchema,
  siteSettingsFormSchema,
  type LandingPageContentFormValues,
  type SiteSettingsFormValues,
} from "@/features/admin/landing-page/validation";
import {
  DEFAULT_LANDING_PAGE_CONTENT,
  mergeLandingPageContent,
} from "@/features/public/site/landing-content";
import { requireAdmin } from "@/server/auth/guards";
import { db } from "@/server/db/client";
import { profiles, siteSettings } from "@/server/db/schema";

function revalidateWebsite() {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/landing-page");
  revalidatePath("/admin/settings");
}

async function getCurrentSettings() {
  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);

  return settings ?? null;
}

export async function saveLandingPageContentAction(
  input: LandingPageContentFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  const validation = landingPageContentSchema.safeParse(input);
  if (!validation.success) {
    return {
      ok: false,
      message: "Konten landing page tidak valid. Periksa kembali kolom yang ditandai.",
    };
  }

  try {
    const current = await getCurrentSettings();
    const profileRows = current
      ? []
      : await db
          .select({
            fullName: profiles.fullName,
            professionalTitle: profiles.professionalTitle,
          })
          .from(profiles)
          .where(eq(profiles.id, 1))
          .limit(1);
    const profile = profileRows[0] ?? null;
    const payload = {
      siteName: current?.siteName ?? profile?.fullName ?? "Oryanda Saputra",
      siteTagline: current?.siteTagline ?? profile?.professionalTitle ?? null,
      defaultSeoTitle: current?.defaultSeoTitle ?? "Oryanda Saputra | Portofolio Profesional",
      defaultSeoDescription:
        current?.defaultSeoDescription ??
        "Portofolio profesional Oryanda Saputra. Jelajahi pengalaman, keahlian, pendidikan, sertifikasi, dan proyek yang pernah dikerjakan.",
      defaultLanguage: current?.defaultLanguage ?? "id",
      contactFormEnabled: current?.contactFormEnabled ?? false,
      landingContent: validation.data,
    };

    await db
      .insert(siteSettings)
      .values({ id: 1, ...payload })
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: { ...payload, updatedAt: new Date() },
      });

    revalidateWebsite();
    return { ok: true, message: "Konten landing page berhasil disimpan dan diperbarui." };
  } catch (error) {
    console.error("Failed to save landing page content.", error);
    return {
      ok: false,
      message: "Konten landing page gagal disimpan. Periksa koneksi database lalu coba kembali.",
    };
  }
}

export async function saveSiteSettingsAction(
  input: SiteSettingsFormValues,
): Promise<AdminMutationResult> {
  await requireAdmin();

  const validation = siteSettingsFormSchema.safeParse(input);
  if (!validation.success) {
    return {
      ok: false,
      message: "Pengaturan website tidak valid. Periksa kembali kolom yang ditandai.",
    };
  }

  try {
    const current = await getCurrentSettings();

    const payload = {
      siteName: validation.data.siteName,
      siteTagline: validation.data.siteTagline || null,
      defaultSeoTitle: validation.data.defaultSeoTitle || null,
      defaultSeoDescription: validation.data.defaultSeoDescription || null,
      defaultLanguage: current?.defaultLanguage ?? "id",
      contactFormEnabled: current?.contactFormEnabled ?? false,
      landingContent: mergeLandingPageContent(
        current?.landingContent ?? DEFAULT_LANDING_PAGE_CONTENT,
      ),
    };

    await db
      .insert(siteSettings)
      .values({
        id: 1,
        ...payload,
      })
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: { ...payload, updatedAt: new Date() },
      });

    revalidateWebsite();
    return { ok: true, message: "Pengaturan website berhasil disimpan." };
  } catch (error) {
    console.error("Failed to save site settings.", error);
    return {
      ok: false,
      message: "Pengaturan website gagal disimpan. Periksa koneksi database lalu coba kembali.",
    };
  }
}
