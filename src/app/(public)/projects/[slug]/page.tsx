import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudyContent } from "@/components/public/projects/project-case-study-content";
import { ProjectCaseStudyHero } from "@/components/public/projects/project-case-study-hero";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import {
  getPublicAdjacentProjectsBySlug,
  getPublicProjectCaseStudyBySlug,
} from "@/features/public/projects/queries";
import { getPublicSiteShellData } from "@/features/public/site/queries";
import { getSiteUrl } from "@/server/env";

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

  const project = await getPublicProjectCaseStudyBySlug(slug);

  if (!project) {
    return {
      title: "Proyek Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const coverImage = project.cover
    ? {
        url: project.cover.url,
        alt: project.cover.altText || project.name,
      }
    : null;

  return {
    title: project.name,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      locale: "id_ID",
      title: `${project.name} | Oryanda Saputra`,
      description: project.shortDescription,
      url: `/projects/${slug}`,
      ...(project.publishedAt ? { publishedTime: project.publishedAt } : {}),
      ...(coverImage ? { images: [coverImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Oryanda Saputra`,
      description: project.shortDescription,
      ...(coverImage ? { images: [coverImage.url] } : {}),
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyPageProps) {
  const { slug } = await params;

  const [project, adjacent, shell] = await Promise.all([
    getPublicProjectCaseStudyBySlug(slug),
    getPublicAdjacentProjectsBySlug(slug),
    getPublicSiteShellData(),
  ]);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const projectUrl = new URL(`/projects/${project.slug}`, siteUrl).toString();

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      description: project.shortDescription,
      url: projectUrl,
      image: project.cover?.url ?? undefined,
      datePublished: project.publishedAt ?? undefined,
      keywords: project.technologies.length > 0 ? project.technologies.join(", ") : undefined,
      author: {
        "@type": "Person",
        name: shell.siteName,
        url: siteUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Proyek",
          item: new URL("/projects", siteUrl).toString(),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.name,
          item: projectUrl,
        },
      ],
    },
  ];

  return (
    <PublicI18nProvider>
      <div className="site-shell min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#case-study-top"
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

        <main id="case-study-top">
          <ProjectCaseStudyHero project={project} />

          <ProjectCaseStudyContent
            project={project}
            previousProject={adjacent.previous}
            nextProject={adjacent.next}
          />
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
