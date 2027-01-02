"use client";

import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";

import { ProjectMediaFrame } from "@/components/public/projects/project-media-frame";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";
import type { PublicFeaturedProject } from "@/features/public/home/types";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { buildProjectSpecHighlights } from "@/features/public/projects/highlights";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { trackPortfolioEvent } from "@/lib/analytics";

type FeaturedProjectsSectionProps = {
  projects: PublicFeaturedProject[];
  content: LandingPageContent["projects"];
};

export function FeaturedProjectsSection({ projects, content }: FeaturedProjectsSectionProps) {
  const { language, t } = usePublicI18n();
  const visibleProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="editorial-section !block w-full">
      <div className="editorial-container !block w-full">
        <div className="flex w-full flex-col gap-8">
          <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="min-w-0 lg:max-w-xl">
              <SectionHeading
                eyebrow={t(content.eyebrow)}
                index={t(content.index)}
                title={t(projects.length > 0 ? content.title : content.emptyTitle)}
                description={t(
                  projects.length > 0 ? content.description : content.emptyDescription,
                )}
              />
            </div>

            {projects.length > 0 ? (
              <Link
                href="/projects"
                className="editorial-link w-fit shrink-0 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {t(content.allProjectsLabel)}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          {projects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/70 p-8">
              <p className="text-sm leading-7 text-muted-foreground">{t(content.emptyNote)}</p>
              <Link
                href="/projects"
                className="editorial-link mt-4 w-fit rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {t(content.allProjectsLabel)}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {visibleProjects.map((project, index) => {
                const canOpen = project.caseStudyVisibility !== "private";
                const category = project.projectCategory
                  ? PROJECT_CATEGORY_LABELS[project.projectCategory as ProjectCategory]
                  : null;
                const dateRange = project.startDate
                  ? project.endDate
                    ? `${formatPublicMonthYear(project.startDate, language)} – ${formatPublicMonthYear(project.endDate, language)}`
                    : formatPublicMonthYear(project.startDate, language)
                  : null;
                const specs = buildProjectSpecHighlights({
                  projectCategory: project.projectCategory,
                  projectType: project.projectType,
                  organization: project.organization,
                  role: project.role,
                  keyFeatures: project.keyFeatures,
                  technologies: project.technologies,
                  liveUrl: project.liveUrl,
                  repositoryUrl: project.repositoryUrl,
                  caseStudyVisibility: project.caseStudyVisibility,
                });
                const showcaseImages =
                  project.media.length > 0
                    ? project.media
                    : project.cover
                      ? [
                          {
                            id: `${project.id}-cover`,
                            imageType: "cover" as const,
                            url: project.cover.url,
                            altText: project.cover.altText,
                            caption: null,
                          },
                        ]
                      : [];

                return (
                  <article
                    key={project.id}
                    className="overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-[border-color] duration-300 hover:border-primary/40 sm:p-6 lg:p-7"
                  >
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {category ? (
                          <span className="rounded-full border border-primary/25 bg-primary/5 px-2.5 py-0.5 text-[0.7rem] font-semibold text-primary">
                            {category}
                          </span>
                        ) : null}
                        {project.projectType ? (
                          <span className="text-xs text-muted-foreground">
                            {t(project.projectType)}
                          </span>
                        ) : null}
                      </div>

                      {dateRange ? (
                        <span className="font-mono text-[0.7rem] text-muted-foreground">
                          {dateRange}
                        </span>
                      ) : null}
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8">
                      <ProjectMediaFrame
                        projectName={t(project.name)}
                        projectSlug={project.slug}
                        liveUrl={project.liveUrl}
                        images={showcaseImages}
                        sizes="(min-width: 1280px) 44vw, (min-width: 1024px) 48vw, 100vw"
                      />

                      <div className="flex min-w-0 flex-col justify-between gap-5">
                        <div>
                          <h3 className="font-display text-2xl leading-tight font-medium tracking-tight text-foreground sm:text-3xl">
                            {canOpen ? (
                              <Link
                                href={`/projects/${project.slug}`}
                                onClick={() =>
                                  trackPortfolioEvent("project_view", {
                                    slug: project.slug,
                                    source: "home_title",
                                  })
                                }
                                className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                              >
                                {t(project.name)}
                              </Link>
                            ) : (
                              t(project.name)
                            )}
                          </h3>

                          {project.organization ? (
                            <p className="mt-1.5 text-xs font-medium text-primary">
                              {project.organization}
                            </p>
                          ) : null}

                          <p className="mt-3 text-sm leading-7 text-muted-foreground">
                            {t(project.shortDescription)}
                          </p>

                          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {specs.map((spec) => (
                              <div
                                key={spec.label}
                                className="rounded-xl border border-border bg-background/75 px-3 py-2.5"
                              >
                                <p className="font-mono text-[0.62rem] font-medium tracking-wider text-muted-foreground uppercase">
                                  {t(spec.label)}
                                </p>
                                <p className="mt-1 truncate text-xs font-semibold text-foreground">
                                  {t(spec.value)}
                                </p>
                              </div>
                            ))}
                          </div>

                          {project.technologies.length > 0 ? (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {project.technologies.slice(0, 6).map((technology) => (
                                <Link
                                  key={technology}
                                  href={`/projects?tech=${encodeURIComponent(technology)}`}
                                  className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[0.68rem] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                  {technology}
                                </Link>
                              ))}
                              {project.technologies.length > 6 ? (
                                <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[0.68rem] text-muted-foreground">
                                  +{project.technologies.length - 6}
                                </span>
                              ) : null}
                            </div>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                          {canOpen ? (
                            <Link
                              href={`/projects/${project.slug}`}
                              onClick={() =>
                                trackPortfolioEvent("project_view", {
                                  slug: project.slug,
                                  source: "home_cta",
                                })
                              }
                              className="portfolio-primary-button inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                              {t("Baca Studi Kasus")}
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </Link>
                          ) : null}

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackPortfolioEvent("project_demo_click", {
                                  slug: project.slug,
                                  source: "home",
                                })
                              }
                              aria-label={`${t("Demo")} ${t(project.name)} (buka di tab baru)`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                              <ExternalLink className="size-3.5" aria-hidden="true" />
                              {t("Demo Live")}
                            </a>
                          ) : null}

                          {project.repositoryUrl ? (
                            <a
                              href={project.repositoryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackPortfolioEvent("project_repo_click", {
                                  slug: project.slug,
                                  source: "home",
                                })
                              }
                              aria-label={`GitHub ${t(project.name)} (buka di tab baru)`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                              <Code2 className="size-3.5" aria-hidden="true" />
                              GitHub
                            </a>
                          ) : null}

                          {!canOpen && !project.liveUrl && !project.repositoryUrl ? (
                            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Code2 className="size-3.5" aria-hidden="true" />
                              {t("Dokumentasi terbatas")}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
