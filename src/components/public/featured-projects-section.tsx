"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, ImageIcon } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicFeaturedProject } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";

type FeaturedProjectsSectionProps = {
  projects: PublicFeaturedProject[];
  content: LandingPageContent["projects"];
};

export function FeaturedProjectsSection({ projects, content }: FeaturedProjectsSectionProps) {
  const { t } = usePublicI18n();

  return (
    <section id="projects" className="editorial-section">
      <div className="editorial-container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(projects.length > 0 ? content.title : content.emptyTitle)}
            description={t(projects.length > 0 ? content.description : content.emptyDescription)}
          />
          {projects.length > 0 ? (
            <div className="w-fit shrink-0">
              <Link href="/projects" className="editorial-link min-h-9">
                {t(content.allProjectsLabel)}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <p className="mt-1.5 max-w-52 text-xs leading-5 text-muted-foreground">
                {t(content.allProjectsDescription)}
              </p>
            </div>
          ) : null}
        </div>

        {projects.length === 0 ? (
          <div className="mt-8 flex flex-col gap-3 border-y border-border py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">{t(content.emptyNote)}</p>
            <Link href="/projects" className="editorial-link min-h-10 w-fit shrink-0">
              {t(content.allProjectsLabel)}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const canOpen = project.caseStudyVisibility !== "private";
              const category = project.projectCategory
                ? PROJECT_CATEGORY_LABELS[project.projectCategory as ProjectCategory]
                : null;

              return (
                <article
                  key={project.id}
                  className="project-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="project-visual relative aspect-[16/9] overflow-hidden bg-muted">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={t(project.cover.altText)}
                        fill
                        priority={index === 0}
                        sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                        quality={82}
                        className="object-contain transition-opacity duration-300 group-hover:opacity-95"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                        <ImageIcon className="size-9 text-primary/60" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-white backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex min-h-6 flex-wrap items-center gap-2">
                      {category ? (
                        <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[0.65rem] font-semibold text-primary">
                          {category}
                        </span>
                      ) : null}
                      {project.isFeatured ? (
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          Pilihan
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 line-clamp-2 font-display text-xl font-medium leading-snug tracking-[-0.025em] text-foreground">
                      {t(project.name)}
                    </h3>
                    {project.organization ? (
                      <p className="mt-1.5 line-clamp-1 text-xs font-medium text-primary">
                        {project.organization}
                      </p>
                    ) : null}
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                      {t(project.shortDescription)}
                    </p>

                    {project.technologies.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md bg-secondary px-2 py-1 font-mono text-[0.6rem] text-secondary-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                        {project.technologies.length > 4 ? (
                          <span className="rounded-md bg-secondary px-2 py-1 font-mono text-[0.6rem] text-muted-foreground">
                            +{project.technologies.length - 4}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
                      {canOpen ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          title={t("Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek ini.")}
                          className="editorial-link text-xs"
                        >
                          Lihat detail
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={t("Buka situs atau hasil proyek pada tab baru.")}
                          className="editorial-link text-xs"
                        >
                          Demo
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {!canOpen && !project.liveUrl ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Code2 className="size-3.5" aria-hidden="true" />
                          Dokumentasi terbatas
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
