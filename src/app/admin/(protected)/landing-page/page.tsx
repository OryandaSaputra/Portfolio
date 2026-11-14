import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { LandingPageForm } from "@/features/admin/landing-page/components/landing-page-form";
import { getAdminLandingPageContent } from "@/features/admin/landing-page/queries";

export default async function AdminLandingPageContentPage() {
  const content = await getAdminLandingPageContent();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Konten Landing Page"
        description="Kelola teks pembuka, judul, deskripsi, tombol, dan visibilitas setiap bagian halaman utama tanpa mengubah kode."
        actions={
          <Button asChild variant="outline">
            <Link href="/" target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" aria-hidden="true" />
              Lihat website
            </Link>
          </Button>
        }
      />
      <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm leading-6 text-muted-foreground">
        Perubahan akan diterapkan pada halaman publik setelah disimpan. Data profil, pengalaman,
        proyek, pendidikan, keahlian, sertifikasi, foto, dan CV tetap dikelola dari menu
        masing-masing. Menonaktifkan sebuah bagian hanya menyembunyikannya dari website publik,
        tidak menghapus datanya.
      </div>
      <LandingPageForm defaultValues={content} />
    </div>
  );
}
