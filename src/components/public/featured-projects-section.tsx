"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, ImageIcon } from "lucide-react";
import Link from "next/link";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";
import type { PublicFeaturedProject } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type FeaturedProjectsSectionProps = {
  projects: PublicFeaturedProject[];
  content: LandingPageContent["projects"];
};

export function FeaturedProjectsSection({ projects, content }: FeaturedProjectsSectionProps) {
  const { t } = usePublicI18n();

  return (
    <section id="projects" className="editorial-section featured-projects-section">
      <div className="editorial-container featured-projects-layout">
        <div className="featured-projects-intro">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(projects.length > 0 ? content.title : content.emptyTitle)}
            description={t(projects.length > 0 ? content.description : content.emptyDescription)}
          />
          {projects.length > 0 ? (
            <Link
              href="/projects"
              className="editorial-link mt-6 w-fit rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {t(content.allProjectsLabel)}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        {projects.length === 0 ? (
          <div className="featured-projects-empty">
            <p>{t(content.emptyNote)}</p>
            <Link
              href="/projects"
              className="editorial-link mt-4 w-fit rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {t(content.allProjectsLabel)}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="featured-project-grid">
            {projects.slice(0, 3).map((project, index) => {
              const canOpen = project.caseStudyVisibility !== "private";
              const category = project.projectCategory
                ? PROJECT_CATEGORY_LABELS[project.projectCategory as ProjectCategory]
                : null;
              const coverAlt = project.cover?.altText?.trim()
                ? t(project.cover.altText)
                : `${t("Pratinjau proyek")} ${t(project.name)}`;

              return (
                <article key={project.id} className="project-card group">
                  <div className="project-visual">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={coverAlt}
                        fill
                        sizes="(min-width: 1280px) 29vw, (min-width: 640px) 46vw, 100vw"
                        quality={82}
                        className="object-contain"
                      />
                    ) : (
                      <div className="project-placeholder">
                        <ImageIcon className="size-8" aria-hidden="true" />
                      </div>
                    )}
                    <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="project-card-body">
                    <div className="project-card-meta">
                      {category ? <span className="project-category">{category}</span> : null}
                      {project.projectType ? <span>{t(project.projectType)}</span> : null}
                    </div>
                    <h3>{t(project.name)}</h3>
                    {project.organization ? (
                      <p className="project-organization">{project.organization}</p>
                    ) : null}
                    <p className="project-description">{t(project.shortDescription)}</p>
                    {project.technologies.length > 0 ? (
                      <div className="project-tags">
                        {project.technologies.slice(0, 3).map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                        {project.technologies.length > 3 ? (
                          <span>+{project.technologies.length - 3}</span>
                        ) : null}
                      </div>
                    ) : null}
                    <div className="project-card-actions">
                      {canOpen ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="editorial-link rounded-sm text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          {t("Lihat detail")}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t("Demo")} ${t(project.name)} (buka di tab baru)`}
                          className="editorial-link rounded-sm text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          {t("Demo")}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {!canOpen && !project.liveUrl ? (
                        <span className="project-private-note">
                          <Code2 className="size-3.5" aria-hidden="true" />
                          {t("Dokumentasi terbatas")}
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
