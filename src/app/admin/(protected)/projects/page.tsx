import { Cpu, ExternalLink, FolderKanban, Plus } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteProjectAction } from "@/features/admin/projects/project-actions";
import { getAdminProjectsPageData } from "@/features/admin/projects/queries";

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
    hidden: "Disembunyikan",
  };
  return labels[status] ?? status;
}

function visibilityLabel(visibility: string): string {
  const labels: Record<string, string> = {
    public: "Publik",
    limited: "Terbatas",
    private: "Pribadi",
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
        description="Kelola proyek, status publikasi, detail, dan teknologi. Hanya proyek berstatus Terbit yang tampil di halaman publik; penanda Unggulan hanya mengatur prioritas urutan."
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
                Tambah proyek
              </Link>
            </Button>
          </>
        }
      />

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <FolderKanban className="mx-auto size-7 text-muted-foreground" />

          <h2 className="mt-4 font-display text-lg font-semibold">Belum ada proyek</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Tambahkan proyek pertama. Pastikan status publikasi diatur menjadi Terbit agar proyek
            tampil pada halaman portofolio.
          </p>

          <Button asChild className="mt-5">
            <Link href="/admin/projects/new">Tambah proyek</Link>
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
                          {visibilityLabel(project.caseStudyVisibility)} · detail proyek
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

                        <span>Urutan: {project.displayOrder}</span>

                        <span className="break-all">Alamat singkat: {project.slug}</span>
                      </div>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Buka hasil proyek ${project.name} pada tab baru.`}
                          className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          Lihat proyek
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          title={`Ubah informasi, status publikasi, dan detail proyek ${project.name}.`}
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
