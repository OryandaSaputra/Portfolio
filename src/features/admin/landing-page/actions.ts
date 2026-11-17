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
      message: "Invalid landing page content. Review the highlighted fields.",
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
        "Portofolio profesional Oryanda Saputra. Jelajahi pengalaman, keahlian, pendidikan, sertifikat, sertifikasi, dan proyek pilihannya.",
      defaultLanguage: "id",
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
    return { ok: true, message: "Landing page content saved successfully." };
  } catch (error) {
    console.error("Failed to save landing page content.", error);
    return {
      ok: false,
      message: "Failed to save landing page content. Check the database connection and try again.",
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
      message: "Invalid website settings. Review the highlighted fields.",
    };
  }

  try {
    const current = await getCurrentSettings();

    const payload = {
      siteName: validation.data.siteName,
      siteTagline: validation.data.siteTagline || null,
      defaultSeoTitle: validation.data.defaultSeoTitle || null,
      defaultSeoDescription: validation.data.defaultSeoDescription || null,
      defaultLanguage: "id",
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
    return { ok: true, message: "Website settings saved successfully." };
  } catch (error) {
    console.error("Failed to save site settings.", error);
    return {
      ok: false,
      message: "Failed to save website settings. Check the database connection and try again.",
    };
  }
}
