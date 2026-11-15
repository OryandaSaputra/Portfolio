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
    defaultSeoTitle: settings?.defaultSeoTitle ?? "Oryanda Saputra | Professional Portfolio",
    defaultSeoDescription:
      settings?.defaultSeoDescription ??
      "Explore Oryanda Saputra’s experience, skills, education, certifications, and selected projects.",
  };
}
