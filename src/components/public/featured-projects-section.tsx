"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, ImageIcon } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicFeaturedProject } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type FeaturedProjectsSectionProps = {
  projects: PublicFeaturedProject[];
  content: LandingPageContent["projects"];
};

export function FeaturedProjectsSection({ projects, content }: FeaturedProjectsSectionProps) {
  const { t } = usePublicI18n();

  if (projects.length === 0) {
    return (
      <section id="projects" className="editorial-section">
        <div className="editorial-container">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(content.emptyTitle)}
            description={t(content.emptyDescription)}
          />
          <div className="mt-8 flex flex-col gap-3 border-y border-border py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">{t(content.emptyNote)}</p>
            <Link href="/projects" className="editorial-link min-h-10 w-fit shrink-0">
              {t(content.allProjectsLabel)} <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const [featured, ...others] = projects;
  const canOpenFeatured = featured.caseStudyVisibility !== "private";

  return (
    <section id="projects" className="editorial-section">
      <div className="editorial-container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(content.title)}
            description={t(content.description)}
          />
          <div className="w-fit shrink-0">
            <Link href="/projects" className="editorial-link min-h-9">
              {t(content.allProjectsLabel)} <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-1.5 max-w-52 text-xs leading-5 text-muted-foreground">
              {t(content.allProjectsDescription)}
            </p>
          </div>
        </div>

        <article className="project-card group mt-7 grid overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="project-visual aspect-video self-start bg-muted lg:aspect-video lg:min-h-0">
            {featured.cover ? (
              <Image
                src={featured.cover.url}
                alt={t(featured.cover.altText)}
                fill
                priority
                sizes="(min-width: 1024px) 54vw, 100vw"
                quality={85}
                className="object-contain transition-opacity duration-300 group-hover:opacity-95"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                <ImageIcon className="size-12 text-primary/60" aria-hidden="true" />
              </div>
            )}
            <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
              {featured.isFeatured ? `${t("PROYEK UNGGULAN")} / 01` : `${t("PROYEK")} / 01`}
            </span>
          </div>
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:p-8">
            <div>
              <div className="flex flex-wrap gap-2 text-[0.68rem] text-muted-foreground">
                {featured.projectType ? <span>{t(featured.projectType)}</span> : null}
                {featured.organization ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{featured.organization}</span>
                  </>
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-3xl leading-[0.98] font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
                {t(featured.name)}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                {t(featured.shortDescription)}
              </p>
              {featured.role ? (
                <div className="mt-5 border-t border-border pt-3">
                  <p className="eyebrow text-muted-foreground">{t("Peran dan kontribusi")}</p>
                  <p className="mt-1.5 text-sm font-medium text-foreground">{t(featured.role)}</p>
                </div>
              ) : null}
            </div>
            <div>
              {featured.technologies.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                  {featured.technologies.map((technology) => (
                    <span key={technology} className="font-mono text-[0.62rem] text-muted-foreground">
                      {technology}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-4">
                {canOpenFeatured ? (
                  <div>
                    <Link
                      href={`/projects/${featured.slug}`}
                      title={t("Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek ini.")}
                      className="portfolio-primary-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                    >
                      {t("Lihat detail proyek")} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-1.5 max-w-56 text-xs leading-5 text-muted-foreground">
                      {t("Pelajari tujuan, proses, kontribusi, dan hasil pekerjaan.")}
                    </p>
                  </div>
                ) : null}
                {featured.liveUrl ? (
                  <div>
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t("Buka situs atau hasil proyek pada tab baru.")}
                      className="editorial-link"
                    >
                      {t("Kunjungi situs proyek")} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <p className="mt-1.5 max-w-48 text-xs leading-5 text-muted-foreground">
                      {t("Lihat hasil proyek secara langsung.")}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {others.map((project, index) => {
              const canOpen = project.caseStudyVisibility !== "private";
              return (
                <article
                  key={project.id}
                  className="project-card group min-w-0 overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="project-visual aspect-video bg-muted">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={t(project.cover.altText)}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        quality={85}
                        className="object-contain transition-opacity duration-300 group-hover:opacity-95"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-muted">
                        <Code2 className="size-9 text-primary/60" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
                      {project.isFeatured ? `${t("PROYEK UNGGULAN")} / ` : `${t("PROYEK")} / `}
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="eyebrow text-muted-foreground">{t(project.projectType ?? "Proyek")}</p>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-foreground">
                      {t(project.name)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                      {t(project.shortDescription)}
                    </p>
                    {project.technologies.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                        {project.technologies.slice(0, 6).map((technology) => (
                          <span key={technology} className="font-mono text-[0.62rem] text-muted-foreground">
                            {technology}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                      {canOpen ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          title={t("Baca penjelasan lengkap mengenai proyek ini.")}
                          className="editorial-link"
                        >
                          {t("Baca detail proyek")} <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.repositoryUrl ? (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={t("Buka repositori kode proyek pada tab baru.")}
                          className="editorial-link"
                        >
                          {t("Lihat kode sumber")} <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
