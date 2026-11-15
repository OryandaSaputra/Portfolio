import type { Metadata } from "next";
import { cookies } from "next/headers";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import { PublicHeader } from "@/components/public/public-header";
import { ProjectCatalog } from "@/components/public/projects/project-catalog";
import { EmptyProjectCatalog, ProjectCatalogIntro } from "@/components/public/projects/project-catalog-intro";
import { getPublicProjects } from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Work",
  description:
    "Explore Oryanda Saputra’s projects, including roles, technologies, development processes, and outcomes.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Projects & Work | Oryanda Saputra",
    description:
      "Explore Oryanda Saputra’s projects, including roles, technologies, development processes, and outcomes.",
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
  const [projects, shell, cookieStore] = await Promise.all([
    getPublicProjects(),
    getPublicSiteShellData(),
    cookies(),
  ]);
  const savedLanguage = cookieStore.get("oryanda-portfolio-language")?.value;
  const initialLanguage = savedLanguage === "id" || savedLanguage === "en"
    ? savedLanguage
    : "en";

  return (
    <PublicI18nProvider initialLanguage={initialLanguage}>
    <div className="site-shell min-h-screen">
      <PublicHeader siteName={shell.siteName} items={NAVIGATION_ITEMS} homeHref="/#home" />

      <main id="projects-top" className="min-h-screen">
        <ProjectCatalogIntro />

        <section className="editorial-container py-12 sm:py-16">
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
