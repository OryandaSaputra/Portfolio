import type { MetadataRoute } from "next";

import { getPublicProjects } from "@/features/public/projects/queries";
import { getSiteUrl } from "@/server/env";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: new URL("/", baseUrl).toString(),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/projects", baseUrl).toString(),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  try {
    const projects = await getPublicProjects();

    const projectEntries: MetadataRoute.Sitemap = projects
      .filter((project) => project.caseStudyVisibility !== "private")
      .map((project) => ({
        url: new URL(`/projects/${project.slug}`, baseUrl).toString(),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
      }));

    return [...staticEntries, ...projectEntries];
  } catch (error) {
    console.error("Gagal memuat daftar proyek untuk sitemap.xml.", error);

    return staticEntries;
  }
}
