import { Images } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { ProjectForm } from "@/features/admin/projects/components/project-form";
import { ProjectTechnologyManager } from "@/features/admin/projects/components/project-technology-manager";
import {
  getAdminProjectById,
  getAdminProjectTechnologyLinks,
  getAdminTechnologies,
} from "@/features/admin/projects/queries";
import { toMultilineText } from "@/features/admin/projects/utils";
import { isProjectCategory } from "@/features/projects/categories";

type EditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;

  if (!z.string().uuid().safeParse(id).success) {
    notFound();
  }

  const [project, technologies, links] = await Promise.all([
    getAdminProjectById(id),

    getAdminTechnologies(),

    getAdminProjectTechnologyLinks(id),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Projects"
        title="Edit Project"
        description={project.name}
        actions={
          <Button asChild variant="outline">
            <Link href={`/admin/projects/${project.id}/media`}>
              <Images className="size-4" aria-hidden="true" />
              Manage Media
            </Link>
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>

          <CardDescription>
            Update project information, publication status, and case study details.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ProjectForm
            mode="edit"
            projectId={project.id}
            defaultValues={{
              name: project.name,

              slug: project.slug,

              projectType: project.projectType ?? "",

              projectCategory: isProjectCategory(project.projectCategory)
                ? project.projectCategory
                : undefined,

              organization: project.organization ?? "",

              shortDescription: project.shortDescription,

              fullDescription: project.fullDescription ?? "",

              background: project.background ?? "",

              problem: project.problem ?? "",

              solution: project.solution ?? "",

              role: project.role ?? "",

              keyFeaturesText: toMultilineText(project.keyFeatures),

              challenges: project.challenges ?? "",

              learning: project.learning ?? "",

              repositoryUrl: project.repositoryUrl ?? "",

              liveUrl: project.liveUrl ?? "",

              documentationUrl: project.documentationUrl ?? "",

              startDate: project.startDate ?? "",

              endDate: project.endDate ?? "",

              status: project.status,

              caseStudyVisibility: project.caseStudyVisibility,

              isFeatured: project.isFeatured,

              displayOrder: project.displayOrder,
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Technology List</CardTitle>

          <CardDescription>
            Add the technologies used and arrange their order for this project.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ProjectTechnologyManager
            projectId={project.id}
            technologies={technologies.map((technology) => ({
              id: technology.id,
              name: technology.name,
            }))}
            links={links}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project Media</CardTitle>

          <CardDescription>
            Cover and screenshot management is available in the dedicated media workspace.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Button asChild>
            <Link href={`/admin/projects/${project.id}/media`}>
              <Images className="size-4" aria-hidden="true" />
              Manage project media
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
