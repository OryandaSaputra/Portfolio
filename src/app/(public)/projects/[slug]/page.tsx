import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import { PublicHeader } from "@/components/public/public-header";
import { ProjectCaseStudyContent } from "@/components/public/projects/project-case-study-content";
import { ProjectCaseStudyHero } from "@/components/public/projects/project-case-study-hero";
import {
  getPublicProjectCaseStudyBySlug,
  getPublicProjectSeoBySlug,
} from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";

export const dynamic = "force-dynamic";

type ProjectCaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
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

export async function generateMetadata({ params }: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = await getPublicProjectSeoBySlug(slug);

  if (!project) {
    return {
      title: "Proyek Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${project.name} | Studi Kasus Proyek`,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      locale: "id_ID",
      title: `${project.name} | Oryanda Saputra`,
      description: project.shortDescription,
      url: `/projects/${slug}`,
    },
    twitter: {
      card: "summary",
      title: `${project.name} | Oryanda Saputra`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyPageProps) {
  const { slug } = await params;

  const [project, shell] = await Promise.all([
    getPublicProjectCaseStudyBySlug(slug),
    getPublicSiteShellData(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <PublicI18nProvider>
      <div className="site-shell min-h-screen">
        <PublicHeader
          siteName={shell.siteName}
          items={NAVIGATION_ITEMS}
          homeHref="/#home"
          contactEmail={shell.email}
        />

        <main id="case-study-top">
          <ProjectCaseStudyHero project={project} />

          <ProjectCaseStudyContent project={project} />
        </main>

        <PublicFooter
          siteName={shell.siteName}
          siteTagline={shell.siteTagline}
          socialLinks={shell.socialLinks}
          backToTopHref="#case-study-top"
        />
      </div>
    </PublicI18nProvider>
  );
}
