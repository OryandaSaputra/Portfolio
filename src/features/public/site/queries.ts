import "server-only";

import { and, asc, eq } from "drizzle-orm";
import { cache } from "react";

import { translatePortfolioText } from "@/features/public/i18n/translations";
import { createCachedQuery, PUBLIC_CACHE_TAGS } from "@/server/cache";
import { db } from "@/server/db/client";
import { profiles, siteSettings, socialLinks } from "@/server/db/schema";

const SINGLETON_ID = 1;

export type PublicSiteShellData = {
  siteName: string;
  siteTagline: string | null;
  email: string | null;
  socialLinks: Array<{
    id: string;
    platform: string;
    label: string;
    url: string;
  }>;
};

async function fetchPublicSiteShellData(): Promise<PublicSiteShellData> {
  const [settingsRows, profileRows, linkRows] = await Promise.all([
    db
      .select({
        siteName: siteSettings.siteName,
        siteTagline: siteSettings.siteTagline,
      })
      .from(siteSettings)
      .where(eq(siteSettings.id, SINGLETON_ID))
      .limit(1),

    db
      .select({
        id: profiles.id,
        fullName: profiles.fullName,
        professionalTitle: profiles.professionalTitle,
        email: profiles.email,
      })
      .from(profiles)
      .where(eq(profiles.id, SINGLETON_ID))
      .limit(1),

    db
      .select({
        id: socialLinks.id,
        platform: socialLinks.platform,
        label: socialLinks.label,
        url: socialLinks.url,
        displayOrder: socialLinks.displayOrder,
      })
      .from(socialLinks)
      .where(and(eq(socialLinks.profileId, SINGLETON_ID), eq(socialLinks.isVisible, true)))
      .orderBy(asc(socialLinks.displayOrder), asc(socialLinks.label)),
  ]);

  const settings = settingsRows[0] ?? null;
  const profile = profileRows[0] ?? null;

  return {
    siteName: settings?.siteName ?? profile?.fullName ?? "Portofolio",
    siteTagline: settings?.siteTagline ?? profile?.professionalTitle ?? null,
    email: profile?.email ?? null,
    socialLinks: profile
      ? linkRows.map((link) => ({
          id: link.id,
          platform: link.platform,
          label: link.label,
          url: link.url,
        }))
      : [],
  };
}

async function fetchPublicSiteSeoSettings() {
  const [settings] = await db
    .select({
      siteName: siteSettings.siteName,
      defaultSeoTitle: siteSettings.defaultSeoTitle,
      defaultSeoDescription: siteSettings.defaultSeoDescription,
    })
    .from(siteSettings)
    .where(eq(siteSettings.id, SINGLETON_ID))
    .limit(1);

  const title =
    settings?.defaultSeoTitle ?? "Oryanda Saputra | Portofolio Full-Stack Web Developer";
  const description =
    settings?.defaultSeoDescription ??
    "Jelajahi pengalaman, keahlian teknis, pendidikan, sertifikat, sertifikasi, dan proyek pilihan Oryanda Saputra.";

  return {
    siteName: settings?.siteName ?? "Oryanda Saputra",
    title: translatePortfolioText(title, "id"),
    description: translatePortfolioText(description, "id"),
  };
}

const getCachedPublicSiteShellData = createCachedQuery(
  fetchPublicSiteShellData,
  ["public-site-shell-data"],
  {
    tags: [PUBLIC_CACHE_TAGS.site],
  },
);

const getCachedPublicSiteSeoSettings = createCachedQuery(
  fetchPublicSiteSeoSettings,
  ["public-site-seo-settings"],
  {
    tags: [PUBLIC_CACHE_TAGS.site],
  },
);

export const getPublicSiteShellData = cache(async (): Promise<PublicSiteShellData> => {
  return getCachedPublicSiteShellData();
});

export const getPublicSiteSeoSettings = cache(async () => {
  return getCachedPublicSiteSeoSettings();
});
