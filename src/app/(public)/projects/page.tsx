import type { Metadata } from "next";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import { ProjectCatalog } from "@/components/public/projects/project-catalog";
import {
  EmptyProjectCatalog,
  ProjectCatalogIntro,
} from "@/components/public/projects/project-catalog-intro";
import styles from "@/components/public/projects/project-catalog.module.css";
import { isProjectCategory } from "@/features/projects/categories";
import { getPublicProjects } from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";
import { getSiteUrl } from "@/server/env";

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
    card: "summary_large_image",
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

type ProjectsPageProps = {
  searchParams: Promise<{
    tech?: string | string[];
    category?: string | string[];
    q?: string | string[];
  }>;
};

function readSingleParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const [resolvedParams, projects, shell] = await Promise.all([
    searchParams,
    getPublicProjects(),
    getPublicSiteShellData(),
  ]);

  const initialTech = readSingleParam(resolvedParams.tech).trim();
  const initialQuery = readSingleParam(resolvedParams.q).trim();
  const rawCategory = readSingleParam(resolvedParams.category).trim().toLowerCase();
  const initialCategory = isProjectCategory(rawCategory) ? rawCategory : "semua";

  const siteUrl = getSiteUrl();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Proyek dan Karya Pilihan",
    description:
      "Katalog proyek pilihan, kontribusi teknis, dan studi kasus pengembangan web oleh Oryanda Saputra.",
    url: new URL("/projects", siteUrl).toString(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects
        .filter((project) => project.caseStudyVisibility !== "private")
        .map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: new URL(`/projects/${project.slug}`, siteUrl).toString(),
        })),
    },
  };

  return (
    <PublicI18nProvider>
      <div className="site-shell min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#projects-top"
          className="portfolio-primary-button fixed top-4 left-4 z-[100] -translate-y-24 rounded-full px-5 py-3 text-sm font-semibold transition-transform focus:translate-y-0 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none"
        >
          Lewati ke konten utama
        </a>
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
              <ProjectCatalog
                projects={projects}
                initialQuery={initialQuery}
                initialTechnology={initialTech}
                initialCategory={initialCategory}
              />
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

//
