import "server-only";

import { count } from "drizzle-orm";
import { cache } from "react";

import { db } from "@/server/db/client";
import {
  certifications,
  contactMessages,
  experiences,
  organizationExperiences,
  profiles,
  projects,
  skills,
} from "@/server/db/schema";

export type AdminDashboardSummary = {
  totalProjects: number;
  publishedProjects: number;
  draftProjects: number;
  hiddenProjects: number;
  totalExperiences: number;
  totalSkills: number;
  totalCertifications: number;
  totalOrganizations: number;
  totalMessages: number;
  unreadMessages: number;
  profileConfigured: boolean;
};

function readCount(result: Array<{ value: number }>): number {
  return result[0]?.value ?? 0;
}

export const getAdminDashboardSummary = cache(async (): Promise<AdminDashboardSummary> => {
  const [
    projectStatusRows,
    messageStatusRows,
    totalExperiencesResult,
    totalSkillsResult,
    totalCertificationsResult,
    totalOrganizationsResult,
    profileResult,
  ] = await Promise.all([
    db
      .select({
        status: projects.status,
        total: count(),
      })
      .from(projects)
      .groupBy(projects.status),

    db
      .select({
        status: contactMessages.status,
        total: count(),
      })
      .from(contactMessages)
      .groupBy(contactMessages.status),

    db
      .select({
        value: count(),
      })
      .from(experiences),

    db
      .select({
        value: count(),
      })
      .from(skills),

    db
      .select({
        value: count(),
      })
      .from(certifications),

    db
      .select({
        value: count(),
      })
      .from(organizationExperiences),

    db
      .select({
        id: profiles.id,
      })
      .from(profiles)
      .limit(1),
  ]);

  let publishedProjects = 0;
  let draftProjects = 0;
  let hiddenProjects = 0;

  for (const row of projectStatusRows) {
    if (row.status === "published") publishedProjects = row.total;
    if (row.status === "draft") draftProjects = row.total;
    if (row.status === "hidden") hiddenProjects = row.total;
  }

  let totalMessages = 0;
  let unreadMessages = 0;

  for (const row of messageStatusRows) {
    totalMessages += row.total;
    if (row.status === "unread") unreadMessages = row.total;
  }

  return {
    totalProjects: publishedProjects + draftProjects + hiddenProjects,
    publishedProjects,
    draftProjects,
    hiddenProjects,
    totalExperiences: readCount(totalExperiencesResult),
    totalSkills: readCount(totalSkillsResult),
    totalCertifications: readCount(totalCertificationsResult),
    totalOrganizations: readCount(totalOrganizationsResult),
    totalMessages,
    unreadMessages,
    profileConfigured: profileResult.length > 0,
  };
});
