"use client";

import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, Code2, FileText } from "lucide-react";
import Link from "next/link";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicProjectCaseStudy } from "@/features/public/projects/types";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";

type ProjectCaseStudyHeroProps = { project: PublicProjectCaseStudy };

export function ProjectCaseStudyHero({ project }: ProjectCaseStudyHeroProps) {
  const { language, t } = usePublicI18n();
  const dateRange =
    project.startDate && project.endDate
      ? `${formatPublicMonthYear(project.startDate, language)} — ${formatPublicMonthYear(project.endDate, language)}`
      : project.startDate
        ? formatPublicMonthYear(project.startDate, language)
        : null;

  return (
    <section className="editorial-section !min-h-0 !py-10 sm:!py-14">
      <div className="editorial-container">
        <Link href="/projects" className="editorial-link min-h-9">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Kembali ke seluruh proyek")}
        </Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {project.projectCategory ? (
                <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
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
            <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.3rem)] leading-[0.9] font-medium tracking-[-0.06em] text-foreground">
              {t(project.name)}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t(project.shortDescription)}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">
              {project.organization ? (
                <span className="inline-flex items-center gap-2">
                  <Building2 className="size-3.5" aria-hidden="true" />
                  {project.organization}
                </span>
              ) : null}
              {dateRange ? (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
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
              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="font-mono text-[0.65rem] text-muted-foreground">
                    {technology}
                  </span>
                ))}
              </div>
            ) : null}
            {project.repositoryUrl || project.liveUrl || project.documentationUrl ? (
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-4">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("Buka hasil proyek secara langsung pada tab baru.")}
                    className="portfolio-primary-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold"
                  >
                    {t("Kunjungi situs proyek")}{" "}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("Buka repositori kode proyek pada tab baru.")}
                    className="editorial-link"
                  >
                    <Code2 className="size-4" aria-hidden="true" />
                    {t("Lihat kode sumber")} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
                {project.documentationUrl ? (
                  <a
                    href={project.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("Buka dokumen pendukung proyek pada tab baru.")}
                    className="editorial-link"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    {t("Baca dokumentasi")} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="project-visual relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
            {project.cover ? (
              <Image
                src={project.cover.url}
                alt={t(project.cover.altText)}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <Code2 className="size-12 text-primary/60" aria-hidden="true" />
              </div>
            )}
            {project.cover?.caption ? (
              <p className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/55 px-5 py-3 text-xs text-white backdrop-blur-sm">
                {t(project.cover.caption)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
