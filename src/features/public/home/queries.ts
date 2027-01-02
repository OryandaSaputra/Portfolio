import "server-only";

import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { cache } from "react";

import type {
  PublicCertification,
  PublicEducation,
  PublicExperience,
  PublicFeaturedProject,
  PublicHomePageData,
  PublicOrganizationExperience,
  PublicProfile,
  PublicProjectMediaItem,
  PublicSiteSettings,
  PublicSkillCategory,
  PublicSocialLink,
} from "@/features/public/home/types";
import { toStringArray } from "@/features/public/home/utils";
import { mergeLandingPageContent } from "@/features/public/site/landing-content";
import { createCachedQuery, PUBLIC_CACHE_TAGS } from "@/server/cache";
import { db } from "@/server/db/client";
import {
  certifications,
  educations,
  experiences,
  mediaAssets,
  organizationExperiences,
  profiles,
  projectImages,
  projects,
  projectTechnologies,
  siteSettings,
  skillCategories,
  skills,
  socialLinks,
  technologies,
} from "@/server/db/schema";

const SINGLETON_PROFILE_ID = 1;
const HOME_PROJECT_PREVIEW_LIMIT = 6;
const MAX_SHOWCASE_MEDIA_PER_PROJECT = 4;

async function fetchPublicHomePageData(): Promise<PublicHomePageData> {
  // Wave 1: seluruh tabel independen (profiles & site_settings dijamin singleton id = 1 oleh DB check).
  const [
    profileRows,
    settingsRows,
    socialRows,
    experienceRows,
    organizationRows,
    educationRows,
    skillRows,
    certificationRows,
    projectRows,
  ] = await Promise.all([
    db
      .select({
        id: profiles.id,
        fullName: profiles.fullName,
        professionalTitle: profiles.professionalTitle,
        shortIntroduction: profiles.shortIntroduction,
        about: profiles.about,
        location: profiles.location,
        email: profiles.email,
        phone: profiles.phone,
        showPhonePublicly: profiles.showPhonePublicly,
        careerFocus: profiles.careerFocus,
        heroTagline: profiles.heroTagline,
        profileImageMediaId: profiles.profileImageMediaId,
        cvMediaId: profiles.cvMediaId,
      })
      .from(profiles)
      .where(eq(profiles.id, SINGLETON_PROFILE_ID))
      .limit(1),

    db
      .select({
        siteName: siteSettings.siteName,
        siteTagline: siteSettings.siteTagline,
        contactFormEnabled: siteSettings.contactFormEnabled,
        defaultSeoTitle: siteSettings.defaultSeoTitle,
        defaultSeoDescription: siteSettings.defaultSeoDescription,
        landingContent: siteSettings.landingContent,
      })
      .from(siteSettings)
      .where(eq(siteSettings.id, SINGLETON_PROFILE_ID))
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
      .where(and(eq(socialLinks.profileId, SINGLETON_PROFILE_ID), eq(socialLinks.isVisible, true)))
      .orderBy(asc(socialLinks.displayOrder), asc(socialLinks.label)),

    db
      .select({
        id: experiences.id,
        company: experiences.company,
        position: experiences.position,
        employmentType: experiences.employmentType,
        location: experiences.location,
        startDate: experiences.startDate,
        endDate: experiences.endDate,
        isCurrent: experiences.isCurrent,
        description: experiences.description,
        responsibilities: experiences.responsibilities,
        technologies: experiences.technologies,
        achievements: experiences.achievements,
        displayOrder: experiences.displayOrder,
      })
      .from(experiences)
      .where(eq(experiences.isVisible, true))
      .orderBy(asc(experiences.displayOrder), desc(experiences.startDate)),

    db
      .select({
        id: organizationExperiences.id,
        organization: organizationExperiences.organization,
        position: organizationExperiences.position,
        startDate: organizationExperiences.startDate,
        endDate: organizationExperiences.endDate,
        isCurrent: organizationExperiences.isCurrent,
        description: organizationExperiences.description,
        responsibilities: organizationExperiences.responsibilities,
        displayOrder: organizationExperiences.displayOrder,
      })
      .from(organizationExperiences)
      .where(eq(organizationExperiences.isVisible, true))
      .orderBy(asc(organizationExperiences.displayOrder), desc(organizationExperiences.startDate)),

    db
      .select({
        id: educations.id,
        institution: educations.institution,
        degree: educations.degree,
        major: educations.major,
        startYear: educations.startYear,
        graduationYear: educations.graduationYear,
        gpa: educations.gpa,
        gpaScale: educations.gpaScale,
        description: educations.description,
        displayOrder: educations.displayOrder,
      })
      .from(educations)
      .where(eq(educations.isVisible, true))
      .orderBy(asc(educations.displayOrder), desc(educations.startYear)),

    db
      .select({
        categoryId: skillCategories.id,
        categoryName: skillCategories.name,
        categorySlug: skillCategories.slug,
        categoryDisplayOrder: skillCategories.displayOrder,
        skillId: skills.id,
        skillName: skills.name,
        skillIcon: skills.icon,
        skillDisplayOrder: skills.displayOrder,
      })
      .from(skillCategories)
      .innerJoin(skills, eq(skills.categoryId, skillCategories.id))
      .where(and(eq(skillCategories.isVisible, true), eq(skills.isVisible, true)))
      .orderBy(asc(skillCategories.displayOrder), asc(skills.displayOrder), asc(skills.name)),

    db
      .select({
        id: certifications.id,
        name: certifications.name,
        issuer: certifications.issuer,
        category: certifications.category,
        status: certifications.status,
        issueDate: certifications.issueDate,
        expirationDate: certifications.expirationDate,
        credentialId: certifications.credentialId,
        credentialUrl: certifications.credentialUrl,
        certificateMediaId: certifications.certificateMediaId,
        displayOrder: certifications.displayOrder,
      })
      .from(certifications)
      .where(eq(certifications.isVisible, true))
      .orderBy(asc(certifications.displayOrder), asc(certifications.name)),

    // Semua proyek berstatus Terbit ditampilkan; isFeatured hanya memengaruhi urutan.
    db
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
        isFeatured: projects.isFeatured,
        displayOrder: projects.displayOrder,
        publishedAt: projects.publishedAt,
        createdAt: projects.createdAt,
      })
      .from(projects)
      .where(eq(projects.status, "published"))
      .orderBy(
        desc(projects.isFeatured),
        asc(projects.displayOrder),
        desc(projects.publishedAt),
        desc(projects.createdAt),
      )
      .limit(HOME_PROJECT_PREVIEW_LIMIT),
  ]);

  const profileRow = profileRows[0] ?? null;
  const settingsRow = settingsRows[0] ?? null;

  const projectIds = projectRows.map((project) => project.id);
  const visibilityByProjectId = new Map(
    projectRows.map((project) => [project.id, project.caseStudyVisibility]),
  );

  const mediaIdSet = new Set<string>();

  for (const certification of certificationRows) {
    if (certification.certificateMediaId) {
      mediaIdSet.add(certification.certificateMediaId);
    }
  }

  if (profileRow?.profileImageMediaId) {
    mediaIdSet.add(profileRow.profileImageMediaId);
  }

  if (profileRow?.cvMediaId) {
    mediaIdSet.add(profileRow.cvMediaId);
  }

  const allReferencedMediaIds = Array.from(mediaIdSet);

  // Wave 2: seluruh relasi sekunder berdasarkan hasil Wave 1.
  const [projectTechnologyRows, projectMediaRows, publicMediaRows] = await Promise.all([
    projectIds.length > 0
      ? db
          .select({
            projectId: projectTechnologies.projectId,
            technologyName: technologies.name,
            displayOrder: projectTechnologies.displayOrder,
          })
          .from(projectTechnologies)
          .innerJoin(technologies, eq(projectTechnologies.technologyId, technologies.id))
          .where(inArray(projectTechnologies.projectId, projectIds))
          .orderBy(asc(projectTechnologies.displayOrder), asc(technologies.name))
      : Promise.resolve([]),

    projectIds.length > 0
      ? db
          .select({
            id: projectImages.id,
            projectId: projectImages.projectId,
            imageType: projectImages.imageType,
            altText: projectImages.altText,
            caption: projectImages.caption,
            displayOrder: projectImages.displayOrder,
            createdAt: projectImages.createdAt,
            url: mediaAssets.storageKey,
          })
          .from(projectImages)
          .innerJoin(mediaAssets, eq(projectImages.mediaAssetId, mediaAssets.id))
          .where(
            and(inArray(projectImages.projectId, projectIds), eq(mediaAssets.visibility, "public")),
          )
          .orderBy(asc(projectImages.displayOrder), asc(projectImages.createdAt))
      : Promise.resolve([]),

    allReferencedMediaIds.length > 0
      ? db
          .select({
            id: mediaAssets.id,
            url: mediaAssets.storageKey,
            mimeType: mediaAssets.mimeType,
          })
          .from(mediaAssets)
          .where(
            and(
              inArray(mediaAssets.id, allReferencedMediaIds),
              eq(mediaAssets.visibility, "public"),
            ),
          )
      : Promise.resolve([]),
  ]);

  const publicMediaById = new Map(publicMediaRows.map((media) => [media.id, media]));

  const technologiesByProjectId = new Map<string, string[]>();

  for (const row of projectTechnologyRows) {
    const current = technologiesByProjectId.get(row.projectId) ?? [];

    current.push(row.technologyName);
    technologiesByProjectId.set(row.projectId, current);
  }

  const coverByProjectId = new Map<string, { url: string; altText: string }>();
  const mediaByProjectId = new Map<string, PublicProjectMediaItem[]>();

  for (const image of projectMediaRows) {
    const visibility = visibilityByProjectId.get(image.projectId);

    // Proyek limited/private hanya boleh menampilkan cover.
    if (visibility !== "public" && image.imageType !== "cover") {
      continue;
    }

    if (image.imageType === "cover" && !coverByProjectId.has(image.projectId)) {
      coverByProjectId.set(image.projectId, {
        url: image.url,
        altText: image.altText,
      });
    }

    const list = mediaByProjectId.get(image.projectId) ?? [];
    list.push({
      id: image.id,
      imageType: image.imageType,
      url: image.url,
      altText: image.altText,
      caption: image.caption,
    });
    mediaByProjectId.set(image.projectId, list);
  }

  // Pastikan gambar bertipe cover selalu di posisi pertama untuk switcher.
  for (const [projectId, items] of mediaByProjectId.entries()) {
    items.sort((a, b) => {
      if (a.imageType === b.imageType) return 0;
      return a.imageType === "cover" ? -1 : 1;
    });
    mediaByProjectId.set(projectId, items.slice(0, MAX_SHOWCASE_MEDIA_PER_PROJECT));
  }

  const categoriesById = new Map<string, PublicSkillCategory>();

  for (const row of skillRows) {
    let category = categoriesById.get(row.categoryId);

    if (!category) {
      category = {
        id: row.categoryId,
        name: row.categoryName,
        slug: row.categorySlug,
        skills: [],
      };
      categoriesById.set(row.categoryId, category);
    }

    category.skills.push({
      id: row.skillId,
      name: row.skillName,
      icon: row.skillIcon,
    });
  }

  const profile: PublicProfile | null = profileRow
    ? {
        fullName: profileRow.fullName,
        professionalTitle: profileRow.professionalTitle,
        shortIntroduction: profileRow.shortIntroduction,
        about: profileRow.about,
        location: profileRow.location,
        email: profileRow.email,
        phone: profileRow.showPhonePublicly ? profileRow.phone : null,
        careerFocus: profileRow.careerFocus,
        heroTagline: profileRow.heroTagline,
        profileImageUrl: profileRow.profileImageMediaId
          ? (() => {
              const media = publicMediaById.get(profileRow.profileImageMediaId);

              return media?.mimeType.startsWith("image/") ? media.url : null;
            })()
          : null,
        cvUrl: profileRow.cvMediaId
          ? (() => {
              const media = publicMediaById.get(profileRow.cvMediaId);

              return media?.mimeType === "application/pdf" ? media.url : null;
            })()
          : null,
      }
    : null;

  const settings: PublicSiteSettings = {
    siteName: settingsRow?.siteName ?? profile?.fullName ?? "Portofolio",
    siteTagline: settingsRow?.siteTagline ?? null,
    defaultLanguage: "id",
    contactFormEnabled: settingsRow?.contactFormEnabled ?? false,
    defaultSeoTitle: settingsRow?.defaultSeoTitle ?? null,
    defaultSeoDescription: settingsRow?.defaultSeoDescription ?? null,
    landingContent: mergeLandingPageContent(settingsRow?.landingContent),
  };

  const publicSocialLinks: PublicSocialLink[] = profileRow
    ? socialRows.map((row) => ({
        id: row.id,
        platform: row.platform,
        label: row.label,
        url: row.url,
      }))
    : [];

  const publicExperiences: PublicExperience[] = experienceRows.map((row) => ({
    id: row.id,
    company: row.company,
    position: row.position,
    employmentType: row.employmentType,
    location: row.location,
    startDate: row.startDate,
    endDate: row.endDate,
    isCurrent: row.isCurrent,
    description: row.description,
    responsibilities: toStringArray(row.responsibilities),
    technologies: toStringArray(row.technologies),
    achievements: toStringArray(row.achievements),
  }));

  const publicOrganizations: PublicOrganizationExperience[] = organizationRows.map((row) => ({
    id: row.id,
    organization: row.organization,
    position: row.position,
    startDate: row.startDate,
    endDate: row.endDate,
    isCurrent: row.isCurrent,
    description: row.description,
    responsibilities: toStringArray(row.responsibilities),
  }));

  const publicEducations: PublicEducation[] = educationRows.map((row) => ({
    id: row.id,
    institution: row.institution,
    degree: row.degree,
    major: row.major,
    startYear: row.startYear,
    graduationYear: row.graduationYear,
    gpa: row.gpa,
    gpaScale: row.gpaScale,
    description: row.description,
  }));

  const publicCertifications: PublicCertification[] = certificationRows.map((row) => {
    const certificateMedia = row.certificateMediaId
      ? publicMediaById.get(row.certificateMediaId)
      : undefined;

    return {
      id: row.id,
      name: row.name,
      issuer: row.issuer,
      category: row.category as PublicCertification["category"],
      status: row.status,
      issueDate: row.issueDate,
      expirationDate: row.expirationDate,
      credentialId: row.credentialId,
      credentialUrl: row.credentialUrl,
      certificateImageUrl: certificateMedia?.mimeType.startsWith("image/")
        ? certificateMedia.url
        : null,
    };
  });

  const publicFeaturedProjects: PublicFeaturedProject[] = projectRows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    projectType: row.projectType,
    projectCategory: row.projectCategory as PublicFeaturedProject["projectCategory"],
    organization: row.organization,
    shortDescription: row.shortDescription,
    role: row.role,
    keyFeatures: toStringArray(row.keyFeatures),
    repositoryUrl: row.repositoryUrl,
    liveUrl: row.liveUrl,
    startDate: row.startDate,
    endDate: row.endDate,
    caseStudyVisibility: row.caseStudyVisibility,
    isFeatured: row.isFeatured,
    technologies: technologiesByProjectId.get(row.id) ?? [],
    cover: coverByProjectId.get(row.id) ?? null,
    media: mediaByProjectId.get(row.id) ?? [],
  }));

  return {
    settings,
    profile,
    socialLinks: publicSocialLinks,
    skillCategories: Array.from(categoriesById.values()),
    experiences: publicExperiences,
    organizationExperiences: publicOrganizations,
    educations: publicEducations,
    featuredProjects: publicFeaturedProjects,
    certifications: publicCertifications,
  };
}

const getCachedPublicHomePageData = createCachedQuery(
  fetchPublicHomePageData,
  ["public-home-page-data"],
  {
    tags: [PUBLIC_CACHE_TAGS.home, PUBLIC_CACHE_TAGS.projects, PUBLIC_CACHE_TAGS.site],
  },
);

export const getPublicHomePageData = cache(async (): Promise<PublicHomePageData> => {
  return getCachedPublicHomePageData();
});
