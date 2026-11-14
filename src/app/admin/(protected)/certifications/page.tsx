import { Award, ExternalLink, Plus } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteCertificationAction } from "@/features/admin/certifications/actions";
import { getAdminCertifications } from "@/features/admin/certifications/queries";

function certificationStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: "Aktif",
    valid: "Valid",
    verified: "Terverifikasi",
    expired: "Kedaluwarsa",
    pending: "Menunggu",
    in_progress: "Dalam proses",
  };
  return labels[status.toLowerCase()] ?? status;
}

export default async function AdminCertificationsPage() {
  const certifications = await getAdminCertifications();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Sertifikasi"
        description="Kelola sertifikasi profesional dan informasi kredensial."
        actions={
          <Button asChild>
            <Link href="/admin/certifications/new">
              <Plus className="size-4" aria-hidden="true" />
              Tambah sertifikasi
            </Link>
          </Button>
        }
      />

      {certifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <Award className="mx-auto size-7 text-muted-foreground" />

          <h2 className="mt-4 font-display text-lg font-semibold">Belum ada sertifikasi</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Tambahkan sertifikasi profesional pertama.
          </p>

          <Button asChild className="mt-5">
            <Link href="/admin/certifications/new">Tambah sertifikasi</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {certifications.map((certification) => {
            const deleteAction = deleteCertificationAction.bind(null, certification.id);

            return (
              <Card key={certification.id} className="gap-0 py-0">
                <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{certification.name}</h2>

                      <Badge variant={certification.isVisible ? "success" : "secondary"}>
                        {certification.isVisible ? "Ditampilkan" : "Disembunyikan"}
                      </Badge>

                      {certification.status ? (
                        <Badge variant="outline">
                          {certificationStatusLabel(certification.status)}
                        </Badge>
                      ) : null}
                    </div>

                    <p className="mt-1 text-sm font-medium text-primary">{certification.issuer}</p>

                    <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                      <p>Diterbitkan: {certification.issueDate ?? "Tidak disebutkan"}</p>

                      <p>Berakhir: {certification.expirationDate ?? "Tidak disebutkan"}</p>

                      {certification.credentialId ? (
                        <p>ID sertifikat: {certification.credentialId}</p>
                      ) : null}

                      {certification.credentialUrl ? (
                        <a
                          href={certification.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex max-w-full items-center gap-1 text-primary hover:underline"
                        >
                          <span className="truncate">Lihat sertifikat</span>

                          <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={`/admin/certifications/${certification.id}/edit`}
                        title={`Ubah informasi sertifikasi ${certification.name}.`}
                      >
                        Ubah
                      </Link>
                    </Button>

                    <DeleteRecordButton itemLabel={certification.name} action={deleteAction} />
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
