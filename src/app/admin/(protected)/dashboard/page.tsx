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
  UsersRound,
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
      label: "Profil Profesional",
      ready: summary.profileConfigured,
      detail: summary.profileConfigured
        ? "Informasi profil utama sudah tersedia dan siap dikelola."
        : "Informasi profil belum ditambahkan.",
    },
    {
      label: "Pengalaman Kerja",
      ready: summary.totalExperiences > 0,
      detail:
        summary.totalExperiences > 0
          ? `${summary.totalExperiences} data pengalaman kerja tersedia.`
          : "Belum ada data pengalaman kerja.",
    },
    {
      label: "Keahlian Teknis",
      ready: summary.totalSkills > 0,
      detail:
        summary.totalSkills > 0
          ? `${summary.totalSkills} keahlian teknis siap dikelola.`
          : "Belum ada keahlian yang ditambahkan.",
    },
    {
      label: "Pengalaman Organisasi",
      ready: summary.totalOrganizations > 0,
      detail:
        summary.totalOrganizations > 0
          ? `${summary.totalOrganizations} data pengalaman organisasi tersedia.`
          : "Belum ada data pengalaman organisasi.",
    },
    {
      label: "Proyek Terpublikasi",
      ready: summary.publishedProjects > 0,
      detail:
        summary.publishedProjects > 0
          ? `${summary.publishedProjects} terbit, ${summary.draftProjects} draf, ${summary.hiddenProjects} tersembunyi.`
          : "Belum ada proyek yang diterbitkan.",
    },
    {
      label: "Sertifikat & Sertifikasi",
      ready: summary.totalCertifications > 0,
      detail:
        summary.totalCertifications > 0
          ? `${summary.totalCertifications} dokumen sertifikat/sertifikasi siap dikelola.`
          : "Belum ada sertifikat atau sertifikasi yang ditambahkan.",
    },
  ];

  const readyCount = readinessItems.filter((item) => item.ready).length;

  return (
    <div className="space-y-10">
      <AdminPageHeader
        eyebrow="Ringkasan Portofolio"
        title="Dasbor"
        description="Pantau kelengkapan konten portofolio, statistik publikasi proyek, dan kotak masuk pesan dari satu tempat."
        actions={
          <Badge variant="success">
            <CircleCheck className="size-3.5" aria-hidden="true" />
            Kesiapan Konten {readyCount}/{readinessItems.length}
          </Badge>
        }
      />

      <section aria-labelledby="dashboard-summary-heading" className="space-y-5">
        <div>
          <h2
            id="dashboard-summary-heading"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Ringkasan Konten & Aktivitas
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Data aktual yang tersimpan pada Neon PostgreSQL.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardStatCard
            label="Proyek"
            value={summary.totalProjects}
            description={`${summary.publishedProjects} terbit · ${summary.draftProjects} draf`}
            icon={FolderKanban}
          />
          <DashboardStatCard
            label="Pesan Masuk"
            value={summary.unreadMessages}
            description={`Belum dibaca · ${summary.totalMessages} total pesan`}
            icon={Mail}
          />
          <DashboardStatCard
            label="Pengalaman Kerja"
            value={summary.totalExperiences}
            description="Catatan pengalaman profesional"
            icon={BriefcaseBusiness}
          />
          <DashboardStatCard
            label="Keahlian"
            value={summary.totalSkills}
            description="Catatan keahlian teknis"
            icon={Sparkles}
          />
          <DashboardStatCard
            label="Sertifikat & Sertifikasi"
            value={summary.totalCertifications}
            description="Dokumen kredensial tersimpan"
            icon={Award}
          />
          <DashboardStatCard
            label="Organisasi"
            value={summary.totalOrganizations}
            description="Pengalaman organisasi & kepemimpinan"
            icon={UsersRound}
          />
          <DashboardStatCard
            label="Status Profil"
            value={summary.profileConfigured ? "Siap" : "Belum Diatur"}
            description="Identitas utama portofolio"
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
            <CardDescription>Status ketersediaan data portofolio secara ringkas.</CardDescription>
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
            <CardTitle>Status Modul CMS</CardTitle>
            <CardDescription>
              Seluruh modul manajemen konten aktif dan terhubung dengan invalidasi cache publik.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-success/25 bg-success/5 p-4">
              <p className="text-sm font-medium">Aktif & Siap Digunakan</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Profil, tautan sosial, pengalaman kerja, organisasi, pendidikan, keahlian, proyek,
                teknologi, media, sertifikasi, konten landing page, kotak masuk pesan, dan
                pengaturan situs.
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium">Ringkasan Kotak Masuk</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {summary.unreadMessages > 0
                  ? `Terdapat ${summary.unreadMessages} pesan belum dibaca dari total ${summary.totalMessages} pesan tersimpan.`
                  : summary.totalMessages > 0
                    ? `Seluruh ${summary.totalMessages} pesan telah ditinjau.`
                    : "Belum ada pesan masuk yang tersimpan di database."}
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
            Pintasan untuk tugas pengelolaan portofolio yang paling sering dilakukan.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <DashboardQuickAction
            title="Ubah Profil"
            description="Perbarui identitas profesional, ringkasan, domisili, kontak, dan tautan media sosial."
            availabilityLabel="Aktif"
            icon={PencilLine}
            href="/admin/profile"
            actionLabel="Kelola Profil"
          />
          <DashboardQuickAction
            title="Tambah Proyek"
            description="Buat proyek baru lengkap dengan status publikasi, studi kasus, dan teknologi."
            availabilityLabel="Aktif"
            icon={Plus}
            href="/admin/projects/new"
            actionLabel="Tambah Proyek"
          />
          <DashboardQuickAction
            title="Kotak Masuk Pesan"
            description="Tinjau pesan belum dibaca, arsipkan pesan lama, atau balas pengunjung via email."
            availabilityLabel={
              summary.unreadMessages > 0 ? `${summary.unreadMessages} baru` : "Aktif"
            }
            icon={Mail}
            href="/admin/messages"
            actionLabel="Buka Pesan Masuk"
          />
          <DashboardQuickAction
            title="Unggah CV / Media"
            description="Perbarui file CV yang dapat diunduh pengunjung melalui halaman Manajemen Media."
            availabilityLabel="Aktif"
            icon={FileUp}
            href="/admin/media"
            actionLabel="Kelola Media"
          />
        </div>
      </section>
    </div>
  );
}
