import "server-only";

import { eq } from "drizzle-orm";

import { mergeLandingPageContent } from "@/features/public/site/landing-content";
import { db } from "@/server/db/client";
import { siteSettings } from "@/server/db/schema";

export async function getAdminLandingPageContent() {
  const [settings] = await db
    .select({ landingContent: siteSettings.landingContent })
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);

  return mergeLandingPageContent(settings?.landingContent);
}

export async function getAdminSiteSettings() {
  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);

  return {
    siteName: settings?.siteName ?? "Oryanda Saputra",
    siteTagline: settings?.siteTagline ?? "",
    defaultSeoTitle: settings?.defaultSeoTitle ?? "Oryanda Saputra | Portofolio Profesional",
    defaultSeoDescription:
      settings?.defaultSeoDescription ??
      "Portofolio profesional Oryanda Saputra. Jelajahi pengalaman, keahlian, pendidikan, sertifikasi, dan proyek yang pernah dikerjakan.",
  };
}
