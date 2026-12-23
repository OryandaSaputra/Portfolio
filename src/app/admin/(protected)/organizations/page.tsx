import { CalendarDays, Plus, UsersRound } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DeleteRecordButton } from "@/features/admin/components/delete-record-button";
import { deleteOrganizationAction } from "@/features/admin/organization/actions";
import { getAdminOrganizations } from "@/features/admin/organization/queries";

export default async function AdminOrganizationsPage() {
  const records = await getAdminOrganizations();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Organisasi"
        description="Kelola pengalaman organisasi dan kepemimpinan yang ditampilkan pada portofolio."
        actions={
          <Button asChild>
            <Link href="/admin/organizations/new">
              <Plus className="size-4" aria-hidden="true" />
              Tambah Organisasi
            </Link>
          </Button>
        }
      />

      {records.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title="Belum ada pengalaman organisasi"
          description="Tambahkan pengalaman kepemimpinan atau organisasi kampus yang relevan dengan profil Anda."
          action={
            <Button asChild>
              <Link href="/admin/organizations/new">
                <Plus className="size-4" aria-hidden="true" />
                Tambah Organisasi
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {records.map((record) => {
            const deleteAction = deleteOrganizationAction.bind(null, record.id);
            return (
              <Card key={record.id} className="gap-0 py-0">
                <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{record.position}</h2>
                      <Badge variant={record.isVisible ? "success" : "secondary"}>
                        {record.isVisible ? "Tampil" : "Tersembunyi"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary">{record.organization}</p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {record.startDate} —{" "}
                      {record.isCurrent ? "Sekarang" : (record.endDate ?? "Belum ditentukan")}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={`/admin/organizations/${record.id}/edit`}
                        title={`Ubah ${record.position} di ${record.organization}.`}
                      >
                        Ubah
                      </Link>
                    </Button>
                    <DeleteRecordButton
                      itemLabel={`${record.position} di ${record.organization}`}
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
