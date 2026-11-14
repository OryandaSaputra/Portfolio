import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { ProjectCatalog } from "@/components/public/projects/project-catalog";
import { getPublicProjects } from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proyek dan Karya",
  description:
    "Jelajahi proyek Oryanda Saputra, termasuk peran, teknologi, proses pengerjaan, dan hasil yang dikembangkan.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Proyek dan Karya | Oryanda Saputra",
    description:
      "Jelajahi proyek Oryanda Saputra, termasuk peran, teknologi, proses pengerjaan, dan hasil yang dikembangkan.",
    url: "/projects",
  },
};

const NAVIGATION_ITEMS = [
  { label: "Beranda", href: "/#home" },
  { label: "Proyek", href: "/projects" },
  { label: "Tentang", href: "/#about" },
  { label: "Pengalaman", href: "/#experience" },
  { label: "Keahlian", href: "/#expertise" },
  { label: "Pendidikan & Sertifikasi", href: "/#credentials" },
  { label: "Kontak", href: "/#contact" },
];

export default async function ProjectsPage() {
  const [projects, shell] = await Promise.all([getPublicProjects(), getPublicSiteShellData()]);

  return (
    <div className="site-shell min-h-screen">
      <PublicHeader siteName={shell.siteName} items={NAVIGATION_ITEMS} homeHref="/#home" />

      <main id="projects-top" className="min-h-screen">
        <section className="editorial-section !py-16 sm:!py-20">
          <div className="editorial-container">
            <Link href="/#projects" className="editorial-link">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Kembali ke halaman utama
            </Link>

            <p className="eyebrow mt-10 text-primary">01 / Katalog Proyek</p>

            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.92] font-medium tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
              Kumpulan karya dan proyek.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Telusuri proyek berdasarkan teknologi, organisasi, peran, atau konteks pengerjaannya.
              Setiap proyek memuat gambaran mengenai proses dan kontribusi di balik hasilnya.
            </p>
          </div>
        </section>

        <section className="editorial-container py-12 sm:py-16">
          {projects.length > 0 ? (
            <ProjectCatalog projects={projects} />
          ) : (
            <div className="border-y border-border py-16 text-center">
              <p className="text-lg font-semibold text-foreground">
                Belum ada proyek yang dipublikasikan.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Proyek akan ditampilkan di halaman ini setelah siap dipublikasikan.
              </p>
            </div>
          )}
        </section>
      </main>

      <PublicFooter
        siteName={shell.siteName}
        siteTagline={shell.siteTagline}
        socialLinks={shell.socialLinks}
        backToTopHref="#projects-top"
      />
    </div>
  );
}
