import { Cpu, ExternalLink, FolderKanban, Plus } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteProjectAction } from "@/features/admin/projects/project-actions";
import { getAdminProjectsPageData } from "@/features/admin/projects/queries";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";

function statusVariant(status: string): "success" | "secondary" | "outline" {
  if (status === "published") {
    return "success";
  }

  if (status === "hidden") {
    return "secondary";
  }

  return "outline";
}

function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    draft: "Draft",
    published: "Published",
    hidden: "Hidden",
  };
  return labels[status] ?? status;
}

function visibilityLabel(visibility: string): string {
  const labels: Record<string, string> = {
    public: "Public",
    limited: "Limited",
    private: "Private",
  };
  return labels[visibility] ?? visibility;
}

export default async function AdminProjectsPage() {
  const projects = await getAdminProjectsPageData();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Portfolio Content"
        title="Projects"
        description="Manage projects, publication status, case study details, and technologies. Only Published projects appear on the public website. Featured projects receive priority on the homepage."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/admin/projects/technologies">
                <Cpu className="size-4" aria-hidden="true" />
                Technologies
              </Link>
            </Button>

            <Button asChild>
              <Link href="/admin/projects/new">
                <Plus className="size-4" aria-hidden="true" />
                Add Project
              </Link>
            </Button>
          </>
        }
      />

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <FolderKanban className="mx-auto size-7 text-muted-foreground" />

          <h2 className="mt-4 font-display text-lg font-semibold">No projects yet</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Add your first project. Set its publication status to Published to display it on the
            portfolio.
          </p>

          <Button asChild className="mt-5">
            <Link href="/admin/projects/new">Add Project</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => {
            const deleteAction = deleteProjectAction.bind(null, project.id);

            return (
              <Card key={project.id} className="gap-0 py-0">
                <CardContent className="p-5 sm:p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-semibold">{project.name}</h2>

                        <Badge variant={statusVariant(project.status)}>
                          {statusLabel(project.status)}
                        </Badge>
                        <Badge variant="outline">
                          {project.projectCategory
                            ? PROJECT_CATEGORY_LABELS[project.projectCategory as ProjectCategory]
                            : "Kategori belum dipilih"}
                        </Badge>

                        <Badge variant="outline">
                          {visibilityLabel(project.caseStudyVisibility)} · case study
                        </Badge>

                        {project.isFeatured ? <Badge variant="success">Featured</Badge> : null}
                      </div>

                      {project.organization ? (
                        <p className="mt-1 text-sm font-medium text-primary">
                          {project.organization}
                        </p>
                      ) : null}

                      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                        <span>Technology count: {project.technologyCount}</span>

                        <span>Display Order: {project.displayOrder}</span>

                        <span className="break-all">Slug: {project.slug}</span>
                      </div>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open the ${project.name} project in a new tab.`}
                          className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          View Project
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          title={`Edit the information, publication status, and details for ${project.name}.`}
                        >
                          Edit
                        </Link>
                      </Button>

                      <DeleteRecordButton itemLabel={project.name} action={deleteAction} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
