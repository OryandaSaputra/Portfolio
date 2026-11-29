import type { Metadata } from "next";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import { PublicHeader } from "@/components/public/public-header";
import { ProjectCatalog } from "@/components/public/projects/project-catalog";
import {
  EmptyProjectCatalog,
  ProjectCatalogIntro,
} from "@/components/public/projects/project-catalog-intro";
import { getPublicProjects } from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";

import styles from "@/components/public/projects/project-catalog.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proyek dan Karya Pilihan",
  description:
    "Jelajahi proyek pilihan, kontribusi teknis, teknologi, dan proses pengembangan yang dikerjakan Oryanda Saputra.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Proyek dan Karya Pilihan | Oryanda Saputra",
    description:
      "Jelajahi proyek pilihan, kontribusi teknis, teknologi, dan proses pengembangan Oryanda Saputra.",
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "Proyek dan Karya Pilihan | Oryanda Saputra",
    description:
      "Jelajahi proyek pilihan, kontribusi teknis, teknologi, dan proses pengembangan Oryanda Saputra.",
  },
};

const NAVIGATION_ITEMS = [
  { label: "Beranda", href: "/#home" },
  { label: "Tentang", href: "/#about" },
  { label: "Pendidikan & Kredensial", href: "/#credentials" },
  { label: "Pengalaman", href: "/#experience" },
  { label: "Proyek", href: "/projects" },
  { label: "Keahlian", href: "/#expertise" },
  { label: "Kontak", href: "/#contact" },
];

export default async function ProjectsPage() {
  const [projects, shell] = await Promise.all([getPublicProjects(), getPublicSiteShellData()]);

  return (
    <PublicI18nProvider>
      <div className="site-shell min-h-screen">
        <PublicHeader
          siteName={shell.siteName}
          items={NAVIGATION_ITEMS}
          homeHref="/#home"
          contactEmail={shell.email}
        />

        <main id="projects-top" className="min-h-screen">
          <ProjectCatalogIntro />

          <section className={styles.catalogSection}>
            {projects.length > 0 ? (
              <ProjectCatalog projects={projects} />
            ) : (
              <EmptyProjectCatalog />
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
    </PublicI18nProvider>
  );
}