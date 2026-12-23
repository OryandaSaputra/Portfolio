import { BriefcaseBusiness, CalendarDays, Plus } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteExperienceAction } from "@/features/admin/experience/actions";
import { getAdminExperiences } from "@/features/admin/experience/queries";

export default async function AdminExperiencePage() {
  const records = await getAdminExperiences();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Pengalaman Kerja"
        description="Kelola riwayat pengalaman kerja dan magang yang ditampilkan pada halaman portofolio."
        actions={
          <Button asChild>
            <Link href="/admin/experience/new">
              <Plus className="size-4" aria-hidden="true" />
              Tambah Pengalaman Kerja
            </Link>
          </Button>
        }
      />

      {records.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title="Belum ada pengalaman kerja"
          description="Tambahkan riwayat magang atau pengalaman kerja profesional Anda agar tampil pada bagian Pengalaman."
          action={
            <Button asChild>
              <Link href="/admin/experience/new">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Pengalaman Kerja
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {records.map((record) => {
            const deleteAction = deleteExperienceAction.bind(null, record.id);
            return (
              <Card key={record.id} className="gap-0 py-0">
                <CardContent className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{record.position}</h2>
                      <Badge variant={record.isVisible ? "success" : "secondary"}>
                        {record.isVisible ? "Tampil" : "Tersembunyi"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary">{record.company}</p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {record.startDate} —{" "}
                      {record.isCurrent ? "Sekarang" : (record.endDate ?? "Belum ditentukan")}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={`/admin/experience/${record.id}/edit`}
                        title={`Ubah ${record.position} di ${record.company}.`}
                      >
                        Ubah
                      </Link>
                    </Button>
                    <DeleteRecordButton
                      itemLabel={`${record.position} di ${record.company}`}
                      action={deleteAction}
                    />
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
