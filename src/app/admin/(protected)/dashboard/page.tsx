import {
  Award,
  BriefcaseBusiness,
  CircleCheck,
  CircleDashed,
  FileUp,
  FolderKanban,
  Mail,
  PencilLine,
  Plus,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DashboardQuickAction } from "@/features/admin/components/dashboard-quick-action";
import { DashboardStatCard } from "@/features/admin/components/dashboard-stat-card";
import { getAdminDashboardSummary } from "@/features/admin/dashboard/queries";

export default async function AdminDashboardPage() {
  const summary = await getAdminDashboardSummary();

  const readinessItems = [
    {
      label: "Profil profesional",
      ready: summary.profileConfigured,
      detail: summary.profileConfigured
        ? "Informasi profil tersedia dan dapat diubah."
        : "Informasi profil belum ditambahkan.",
    },
    {
      label: "Pengalaman profesional",
      ready: summary.totalExperiences > 0,
      detail:
        summary.totalExperiences > 0
          ? `${summary.totalExperiences} data pengalaman tersedia.`
          : "Belum ada data pengalaman kerja.",
    },
    {
      label: "Keahlian",
      ready: summary.totalSkills > 0,
      detail:
        summary.totalSkills > 0
          ? `${summary.totalSkills} data keahlian tersedia dan dapat diubah.`
          : "Belum ada data keahlian.",
    },
    {
      label: "Proyek yang diterbitkan",
      ready: summary.publishedProjects > 0,
      detail:
        summary.publishedProjects > 0
          ? `${summary.publishedProjects} proyek telah diterbitkan.`
          : "Pengelolaan proyek tersedia mulai tahap 8.",
    },
    {
      label: "Sertifikasi",
      ready: summary.totalCertifications > 0,
      detail:
        summary.totalCertifications > 0
          ? `${summary.totalCertifications} data sertifikasi tersedia dan dapat diubah.`
          : "Belum ada data sertifikasi.",
    },
  ];

  return (
    <div className="space-y-10">
      <AdminPageHeader
        eyebrow="Ringkasan Portofolio"
        title="Dasbor"
        description="Tinjau kelengkapan konten portofolio dan kelola informasi profesional yang tersedia di sistem."
        actions={
          <Badge variant="success">
            <CircleCheck className="size-3.5" aria-hidden="true" />
            Panel Administrasi Terlindungi
          </Badge>
        }
      />

      <section aria-labelledby="dashboard-summary-heading" className="space-y-5">
        <div>
          <h2
            id="dashboard-summary-heading"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Ringkasan Konten
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Jumlah data yang saat ini tersimpan di Neon PostgreSQL.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <DashboardStatCard
            label="Proyek"
            value={summary.totalProjects}
            description={`${summary.publishedProjects} diterbitkan`}
            icon={FolderKanban}
          />
          <DashboardStatCard
            label="Pengalaman"
            value={summary.totalExperiences}
            description="Data pengalaman profesional"
            icon={BriefcaseBusiness}
          />
          <DashboardStatCard
            label="Keahlian"
            value={summary.totalSkills}
            description="Data keahlian teknis"
            icon={Sparkles}
          />
          <DashboardStatCard
            label="Sertifikasi"
            value={summary.totalCertifications}
            description="Kredensial profesional"
            icon={Award}
          />
          <DashboardStatCard
            label="Pesan belum dibaca"
            value={summary.unreadMessages}
            description="Pesan kontak yang menunggu ditinjau"
            icon={Mail}
          />
          <DashboardStatCard
            label="Profil"
            value={summary.profileConfigured ? "Sudah diatur" : "Belum diatur"}
            description="Profil profesional utama"
            icon={UserRound}
          />
        </div>
      </section>

      <Separator />

      <section
        aria-labelledby="content-readiness-heading"
        className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)]"
      >
        <Card>
          <CardHeader>
            <CardTitle id="content-readiness-heading">Kesiapan Konten</CardTitle>
            <CardDescription>Ringkasan ketersediaan data portofolio.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {readinessItems.map((item) => (
                <li key={item.label} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                  {item.ready ? (
                    <CircleCheck
                      className="mt-0.5 size-5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleDashed
                      className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ketersediaan CMS</CardTitle>
            <CardDescription>
              Modul konten diaktifkan setelah alur tambah, baca, ubah, hapus, dan otorisasinya siap
              digunakan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-success/25 bg-success/5 p-4">
              <p className="text-sm font-medium">Tersedia saat ini</p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Profil, tautan media sosial, pengalaman kerja, organisasi, pendidikan, keahlian,
                proyek, teknologi, media, dan sertifikasi.
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium">Tahap berikutnya</p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Modul Pesan dan Pengaturan masih dalam tahap pengembangan.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section aria-labelledby="quick-actions-heading" className="space-y-5">
        <div>
          <h2
            id="quick-actions-heading"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Aksi Cepat
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Aksi yang sering digunakan akan aktif ketika modul pengelolaannya sudah tersedia.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <DashboardQuickAction
            title="Ubah Profil"
            description="Kelola identitas profesional, perkenalan, lokasi, informasi kontak, dan tautan media sosial."
            availabilityLabel="Tersedia"
            icon={PencilLine}
            href="/admin/profile"
            actionLabel="Ubah profil"
          />
          <DashboardQuickAction
            title="Tambah Proyek"
            description="Buat detail proyek profesional yang mencakup status publikasi, peran, solusi, teknologi, dan informasi proyek."
            availabilityLabel="Tersedia"
            icon={Plus}
            href="/admin/projects/new"
            actionLabel="Tambah proyek"
          />
          <DashboardQuickAction
            title="Unggah CV"
            description="Ganti berkas CV yang tersedia untuk pengunjung melalui pengelolaan media."
            availabilityLabel="Tersedia"
            icon={FileUp}
            href="/admin/media"
            actionLabel="Kelola berkas CV"
          />
        </div>
      </section>
    </div>
  );
}
