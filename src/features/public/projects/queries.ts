import "server-only";

import { and, asc, desc, eq, inArray, ne } from "drizzle-orm";
import { cache } from "react";

import type {
  PublicAdjacentProjectLink,
  PublicProjectCaseStudy,
  PublicProjectImage,
  PublicProjectSeoRecord,
  PublicProjectSummary,
} from "@/features/public/projects/types";
import { toStringArray } from "@/features/public/projects/utils";
import { createCachedQuery, PUBLIC_CACHE_TAGS } from "@/server/cache";
import { db } from "@/server/db/client";
import {
  mediaAssets,
  projectImages,
  projects,
  projectTechnologies,
  technologies,
} from "@/server/db/schema";

const MAX_CATALOG_MEDIA_PER_PROJECT = 4;

function mapTechnologiesByProject(
  rows: Array<{
    projectId: string;
    technologyName: string;
  }>,
): Map<string, string[]> {
  const map = new Map<string, string[]>();

  for (const row of rows) {
    const current = map.get(row.projectId) ?? [];

    current.push(row.technologyName);
    map.set(row.projectId, current);
  }

  return map;
}

async function fetchPublicProjects(): Promise<PublicProjectSummary[]> {
  const projectRows = await db
    .select({
      id: projects.id,
      name: projects.name,
      slug: projects.slug,
      projectType: projects.projectType,
      projectCategory: projects.projectCategory,
      organization: projects.organization,
      shortDescription: projects.shortDescription,
      role: projects.role,
      keyFeatures: projects.keyFeatures,
      repositoryUrl: projects.repositoryUrl,
      liveUrl: projects.liveUrl,
      startDate: projects.startDate,
      endDate: projects.endDate,
      caseStudyVisibility: projects.caseStudyVisibility,
      displayOrder: projects.displayOrder,
      publishedAt: projects.publishedAt,
      createdAt: projects.createdAt,
    })
    .from(projects)
    .where(eq(projects.status, "published"))
    .orderBy(asc(projects.displayOrder), desc(projects.publishedAt), desc(projects.createdAt));

  const projectIds = projectRows.map((project) => project.id);

  if (projectIds.length === 0) {
    return [];
  }

  const visibilityByProjectId = new Map(
    projectRows.map((project) => [project.id, project.caseStudyVisibility]),
  );

  const [technologyRows, mediaRows] = await Promise.all([
    db
      .select({
        projectId: projectTechnologies.projectId,
        technologyName: technologies.name,
        displayOrder: projectTechnologies.displayOrder,
      })
      .from(projectTechnologies)
      .innerJoin(technologies, eq(projectTechnologies.technologyId, technologies.id))
      .where(inArray(projectTechnologies.projectId, projectIds))
      .orderBy(asc(projectTechnologies.displayOrder), asc(technologies.name)),

    db
      .select({
        id: projectImages.id,
        projectId: projectImages.projectId,
        imageType: projectImages.imageType,
        url: mediaAssets.storageKey,
        altText: projectImages.altText,
        caption: projectImages.caption,
        displayOrder: projectImages.displayOrder,
        createdAt: projectImages.createdAt,
      })
      .from(projectImages)
      .innerJoin(mediaAssets, eq(projectImages.mediaAssetId, mediaAssets.id))
      .where(
        and(inArray(projectImages.projectId, projectIds), eq(mediaAssets.visibility, "public")),
      )
      .orderBy(asc(projectImages.displayOrder), asc(projectImages.createdAt)),
  ]);

  const technologiesByProject = mapTechnologiesByProject(technologyRows);
  const coverByProject = new Map<string, PublicProjectImage>();
  const mediaByProject = new Map<string, PublicProjectImage[]>();

  for (const row of mediaRows) {
    const visibility = visibilityByProjectId.get(row.projectId);

    if (visibility !== "public" && row.imageType !== "cover") {
      continue;
    }

    const image: PublicProjectImage = {
      id: row.id,
      imageType: row.imageType,
      url: row.url,
      altText: row.altText,
      caption: row.caption,
      displayOrder: row.displayOrder,
    };

    if (row.imageType === "cover" && !coverByProject.has(row.projectId)) {
      coverByProject.set(row.projectId, image);
    }

    const list = mediaByProject.get(row.projectId) ?? [];
    list.push(image);
    mediaByProject.set(row.projectId, list);
  }

  for (const [projectId, items] of mediaByProject.entries()) {
    items.sort((a, b) => {
      if (a.imageType === b.imageType) return 0;
      return a.imageType === "cover" ? -1 : 1;
    });
    mediaByProject.set(projectId, items.slice(0, MAX_CATALOG_MEDIA_PER_PROJECT));
  }

  return projectRows.map((project) => ({
    id: project.id,
    name: project.name,
    slug: project.slug,
    projectType: project.projectType,
    projectCategory: project.projectCategory as PublicProjectSummary["projectCategory"],
    organization: project.organization,
    shortDescription: project.shortDescription,
    role: project.role,
    keyFeatures: toStringArray(project.keyFeatures),
    repositoryUrl: project.repositoryUrl,
    liveUrl: project.liveUrl,
    startDate: project.startDate,
    endDate: project.endDate,
    caseStudyVisibility: project.caseStudyVisibility,
    technologies: technologiesByProject.get(project.id) ?? [],
    cover: coverByProject.get(project.id) ?? null,
    media: mediaByProject.get(project.id) ?? [],
  }));
}

async function getProjectTechnologies(projectId: string): Promise<string[]> {
  const rows = await db
    .select({
      technologyName: technologies.name,
      displayOrder: projectTechnologies.displayOrder,
    })
    .from(projectTechnologies)
    .innerJoin(technologies, eq(projectTechnologies.technologyId, technologies.id))
    .where(eq(projectTechnologies.projectId, projectId))
    .orderBy(asc(projectTechnologies.displayOrder), asc(technologies.name));

  return rows.map((row) => row.technologyName);
}

async function getProjectPublicImages(
  projectId: string,
  limited: boolean,
): Promise<PublicProjectImage[]> {
  const selection = {
    id: projectImages.id,
    imageType: projectImages.imageType,
    url: mediaAssets.storageKey,
    altText: projectImages.altText,
    caption: projectImages.caption,
    displayOrder: projectImages.displayOrder,
    createdAt: projectImages.createdAt,
  };

  const rows = limited
    ? await db
        .select(selection)
        .from(projectImages)
        .innerJoin(mediaAssets, eq(projectImages.mediaAssetId, mediaAssets.id))
        .where(
          and(
            eq(projectImages.projectId, projectId),
            eq(projectImages.imageType, "cover"),
            eq(mediaAssets.visibility, "public"),
          ),
        )
        .orderBy(asc(projectImages.displayOrder), asc(projectImages.createdAt))
    : await db
        .select(selection)
        .from(projectImages)
        .innerJoin(mediaAssets, eq(projectImages.mediaAssetId, mediaAssets.id))
        .where(and(eq(projectImages.projectId, projectId), eq(mediaAssets.visibility, "public")))
        .orderBy(asc(projectImages.displayOrder), asc(projectImages.createdAt));

  return rows.map((row) => ({
    id: row.id,
    imageType: row.imageType,
    url: row.url,
    altText: row.altText,
    caption: row.caption,
    displayOrder: row.displayOrder,
  }));
}

async function fetchPublicProjectCaseStudyBySlug(
  slug: string,
): Promise<PublicProjectCaseStudy | null> {
  const [base] = await db
    .select({
      id: projects.id,
      name: projects.name,
      slug: projects.slug,
      projectType: projects.projectType,
      projectCategory: projects.projectCategory,
      organization: projects.organization,
      shortDescription: projects.shortDescription,
      fullDescription: projects.fullDescription,
      background: projects.background,
      problem: projects.problem,
      solution: projects.solution,
      challenges: projects.challenges,
      learning: projects.learning,
      role: projects.role,
      keyFeatures: projects.keyFeatures,
      repositoryUrl: projects.repositoryUrl,
      liveUrl: projects.liveUrl,
      documentationUrl: projects.documentationUrl,
      startDate: projects.startDate,
      endDate: projects.endDate,
      publishedAt: projects.publishedAt,
      caseStudyVisibility: projects.caseStudyVisibility,
    })
    .from(projects)
    .where(
      and(
        eq(projects.slug, slug),
        eq(projects.status, "published"),
        ne(projects.caseStudyVisibility, "private"),
      ),
    )
    .limit(1);

  if (!base) {
    return null;
  }

  const visibility = base.caseStudyVisibility;

  if (visibility !== "public" && visibility !== "limited") {
    return null;
  }

  const limited = visibility === "limited";

  const [technologyNames, images] = await Promise.all([
    getProjectTechnologies(base.id),
    getProjectPublicImages(base.id, limited),
  ]);

  const details: PublicProjectCaseStudy["details"] = limited
    ? {
        background: null,
        problem: null,
        solution: null,
        challenges: null,
        learning: null,
      }
    : {
        background: base.background,
        problem: base.problem,
        solution: base.solution,
        challenges: base.challenges,
        learning: base.learning,
      };

  const cover = images.find((image) => image.imageType === "cover") ?? null;
  const gallery = limited ? [] : images.filter((image) => image.imageType === "screenshot");

  return {
    id: base.id,
    name: base.name,
    slug: base.slug,
    projectType: base.projectType,
    projectCategory: base.projectCategory as PublicProjectCaseStudy["projectCategory"],
    organization: base.organization,
    shortDescription: base.shortDescription,
    fullDescription: base.fullDescription,
    role: base.role,
    keyFeatures: toStringArray(base.keyFeatures),
    repositoryUrl: base.repositoryUrl,
    liveUrl: base.liveUrl,
    documentationUrl: base.documentationUrl,
    startDate: base.startDate,
    endDate: base.endDate,
    publishedAt: base.publishedAt,
    caseStudyVisibility: visibility,
    technologies: technologyNames,
    cover,
    gallery,
    details,
  };
}

async function fetchPublicProjectSeoBySlug(slug: string): Promise<PublicProjectSeoRecord | null> {
  const [project] = await db
    .select({
      name: projects.name,
      shortDescription: projects.shortDescription,
      caseStudyVisibility: projects.caseStudyVisibility,
    })
    .from(projects)
    .where(
      and(
        eq(projects.slug, slug),
        eq(projects.status, "published"),
        ne(projects.caseStudyVisibility, "private"),
      ),
    )
    .limit(1);

  if (!project) {
    return null;
  }

  const visibility = project.caseStudyVisibility;

  if (visibility !== "public" && visibility !== "limited") {
    return null;
  }

  return {
    name: project.name,
    shortDescription: project.shortDescription,
    caseStudyVisibility: visibility,
  };
}

const getCachedPublicProjects = createCachedQuery(fetchPublicProjects, ["public-projects-list"], {
  tags: [PUBLIC_CACHE_TAGS.projects],
});

export const getPublicProjects = cache(async (): Promise<PublicProjectSummary[]> => {
  return getCachedPublicProjects();
});

export const getPublicAdjacentProjectsBySlug = cache(
  async (
    slug: string,
  ): Promise<{
    previous: PublicAdjacentProjectLink | null;
    next: PublicAdjacentProjectLink | null;
  }> => {
    const allProjects = await getPublicProjects();
    const accessible = allProjects.filter((project) => project.caseStudyVisibility !== "private");
    const currentIndex = accessible.findIndex((project) => project.slug === slug);

    if (currentIndex === -1) {
      return { previous: null, next: null };
    }

    const toLink = (project: PublicProjectSummary | undefined): PublicAdjacentProjectLink | null =>
      project
        ? {
            slug: project.slug,
            name: project.name,
            projectCategory: project.projectCategory,
            projectType: project.projectType,
          }
        : null;

    return {
      previous: toLink(accessible[currentIndex - 1]),
      next: toLink(accessible[currentIndex + 1]),
    };
  },
);

export const getPublicProjectCaseStudyBySlug = cache(
  async (slug: string): Promise<PublicProjectCaseStudy | null> => {
    const getCachedCaseStudy = createCachedQuery(
      fetchPublicProjectCaseStudyBySlug,
      ["public-project-case-study", slug],
      {
        tags: [PUBLIC_CACHE_TAGS.projects, PUBLIC_CACHE_TAGS.projectBySlug(slug)],
      },
    );

    return getCachedCaseStudy(slug);
  },
);

export const getPublicProjectSeoBySlug = cache(
  async (slug: string): Promise<PublicProjectSeoRecord | null> => {
    const getCachedSeo = createCachedQuery(
      fetchPublicProjectSeoBySlug,
      ["public-project-seo", slug],
      {
        tags: [PUBLIC_CACHE_TAGS.projects, PUBLIC_CACHE_TAGS.projectBySlug(slug)],
      },
    );

    return getCachedSeo(slug);
  },
);
