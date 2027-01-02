"use client";

import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, Code2, FileText } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { ProjectMediaFrame } from "@/components/public/projects/project-media-frame";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { buildProjectSpecHighlights } from "@/features/public/projects/highlights";
import type { PublicProjectCaseStudy } from "@/features/public/projects/types";
import { trackPortfolioEvent } from "@/lib/analytics";

type ProjectCaseStudyHeroProps = { project: PublicProjectCaseStudy };

export function ProjectCaseStudyHero({ project }: ProjectCaseStudyHeroProps) {
  const { language, t } = usePublicI18n();

  useEffect(() => {
    trackPortfolioEvent("project_view", {
      slug: project.slug,
      source: "case_study_page",
    });
  }, [project.slug]);

  const dateRange =
    project.startDate && project.endDate
      ? `${formatPublicMonthYear(project.startDate, language)} — ${formatPublicMonthYear(project.endDate, language)}`
      : project.startDate
        ? formatPublicMonthYear(project.startDate, language)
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

  const heroImages = [...(project.cover ? [project.cover] : []), ...project.gallery.slice(0, 3)];

  return (
    <section className="editorial-section !block !min-h-0 w-full !py-10 sm:!py-14">
      <div className="editorial-container !block w-full">
        <Link href="/projects" className="editorial-link min-h-9">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Kembali ke seluruh proyek")}
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              {project.projectCategory ? (
                <span className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                  {PROJECT_CATEGORY_LABELS[project.projectCategory as ProjectCategory]}
                </span>
              ) : null}
              {project.projectType ? (
                <span className="eyebrow text-muted-foreground">{t(project.projectType)}</span>
              ) : null}
              {project.caseStudyVisibility === "limited" ? (
                <span className="rounded-full border border-primary/30 px-3 py-1 text-[0.65rem] font-medium text-primary">
                  {t("Studi proyek terbatas")}
                </span>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.05em] text-foreground">
              {t(project.name)}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t(project.shortDescription)}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-muted-foreground">
              {project.organization ? (
                <span className="inline-flex items-center gap-2">
                  <Building2 className="size-3.5 text-primary" aria-hidden="true" />
                  {project.organization}
                </span>
              ) : null}
              {dateRange ? (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-3.5 text-primary" aria-hidden="true" />
                  {dateRange}
                </span>
              ) : null}
            </div>

            {project.role ? (
              <div className="mt-6 border-l-2 border-primary/60 pl-4">
                <p className="eyebrow text-muted-foreground">{t("Peran dan kontribusi saya")}</p>
                <p className="mt-1.5 text-sm font-medium text-foreground">{t(project.role)}</p>
              </div>
            ) : null}

            {project.technologies.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <Link
                    key={technology}
                    href={`/projects?tech=${encodeURIComponent(technology)}`}
                    className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[0.68rem] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {technology}
                  </Link>
                ))}
              </div>
            ) : null}

            {project.repositoryUrl || project.liveUrl || project.documentationUrl ? (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackPortfolioEvent("project_demo_click", {
                        slug: project.slug,
                        source: "case_study",
                      })
                    }
                    title={t("Buka hasil proyek secara langsung pada tab baru.")}
                    className="portfolio-primary-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {t("Kunjungi situs proyek")}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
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
                        source: "case_study",
                      })
                    }
                    title={t("Buka repositori kode proyek pada tab baru.")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    <Code2 className="size-4" aria-hidden="true" />
                    {t("Lihat kode sumber")}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {project.documentationUrl ? (
                  <a
                    href={project.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("Buka dokumen pendukung proyek pada tab baru.")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    {t("Baca dokumentasi")}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <ProjectMediaFrame
            projectName={t(project.name)}
            projectSlug={project.slug}
            liveUrl={project.liveUrl}
            images={heroImages}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-border bg-card px-4 py-3.5 shadow-[var(--shadow-card)]"
            >
              <p className="font-mono text-[0.65rem] font-medium tracking-wider text-muted-foreground uppercase">
                {t(spec.label)}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">{t(spec.value)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
