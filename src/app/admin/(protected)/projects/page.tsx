import { Cpu, ExternalLink, FolderKanban, Globe, Image as ImageIcon, Plus } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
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
    draft: "Draf",
    published: "Terbit",
    hidden: "Tersembunyi",
  };
  return labels[status] ?? status;
}

function visibilityLabel(visibility: string): string {
  const labels: Record<string, string> = {
    public: "Publik",
    limited: "Terbatas",
    private: "Privat",
  };
  return labels[visibility] ?? visibility;
}

export default async function AdminProjectsPage() {
  const projects = await getAdminProjectsPageData();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Proyek"
        description="Kelola proyek, status publikasi, studi kasus, media, dan teknologi. Hanya proyek berstatus Terbit yang tampil pada situs publik, dan proyek Unggulan diprioritaskan di beranda."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/admin/projects/technologies">
                <Cpu className="size-4" aria-hidden="true" />
                Teknologi
              </Link>
            </Button>

            <Button asChild>
              <Link href="/admin/projects/new">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Proyek
              </Link>
            </Button>
          </>
        }
      />

      {projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="Belum ada proyek"
          description="Tambahkan proyek pertama Anda. Atur status publikasi ke Terbit agar proyek tampil di halaman publik."
          action={
            <Button asChild>
              <Link href="/admin/projects/new">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Proyek
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => {
            const deleteAction = deleteProjectAction.bind(null, project.id);
            const isPublicCaseStudy =
              project.status === "published" && project.caseStudyVisibility !== "private";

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
                          Studi kasus · {visibilityLabel(project.caseStudyVisibility)}
                        </Badge>

                        {project.isFeatured ? <Badge variant="success">Unggulan</Badge> : null}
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
                        <span>Jumlah teknologi: {project.technologyCount}</span>
                        <span>Urutan tampilan: {project.displayOrder}</span>
                        <span className="break-all">Slug: {project.slug}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {isPublicCaseStudy ? (
                          <Link
                            href={`/projects/${project.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                          >
                            <Globe className="size-3.5" aria-hidden="true" />
                            Lihat Halaman Publik
                          </Link>
                        ) : null}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Buka demo ${project.name} pada tab baru.`}
                            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                          >
                            Buka Demo Langsung
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link
                          href={`/admin/projects/${project.id}/media`}
                          title={`Kelola gambar sampul dan tangkapan layar untuk ${project.name}.`}
                        >
                          <ImageIcon className="size-4" aria-hidden="true" />
                          Media
                        </Link>
                      </Button>

                      <Button asChild size="sm" variant="outline">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          title={`Ubah informasi, status publikasi, dan detail studi kasus ${project.name}.`}
                        >
                          Ubah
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
