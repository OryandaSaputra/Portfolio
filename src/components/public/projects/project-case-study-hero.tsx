import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, Code2, FileText } from "lucide-react";
import Link from "next/link";

import type { PublicProjectCaseStudy } from "@/features/public/projects/types";
import { formatProjectDateRange } from "@/features/public/projects/utils";

type ProjectCaseStudyHeroProps = { project: PublicProjectCaseStudy };

export function ProjectCaseStudyHero({ project }: ProjectCaseStudyHeroProps) {
  const dateRange = formatProjectDateRange(project.startDate, project.endDate);

  return (
    <section className="editorial-section !py-12 sm:!py-16">
      <div className="editorial-container">
        <Link href="/projects" className="editorial-link">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali ke seluruh proyek
        </Link>
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {project.projectType ? (
                <span className="eyebrow text-primary">{project.projectType}</span>
              ) : null}
              {project.caseStudyVisibility === "limited" ? (
                <span className="rounded-full border border-primary/30 px-3 py-1 text-[0.65rem] font-medium text-primary">
                  Studi proyek terbatas
                </span>
              ) : null}
            </div>
            <h1 className="mt-5 font-display text-[clamp(3.25rem,7vw,6rem)] leading-[0.88] font-medium tracking-[-0.06em] text-foreground">
              {project.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              {project.shortDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">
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
              <div className="mt-7 border-l-2 border-primary/60 pl-4">
                <p className="eyebrow text-muted-foreground">Peran dan kontribusi saya</p>
                <p className="mt-2 text-sm font-medium text-foreground">{project.role}</p>
              </div>
            ) : null}
            {project.technologies.length > 0 ? (
              <div className="mt-7 flex flex-wrap gap-x-3 gap-y-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="font-mono text-[0.65rem] text-muted-foreground">
                    {technology}
                  </span>
                ))}
              </div>
            ) : null}
            {project.repositoryUrl || project.liveUrl || project.documentationUrl ? (
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-5">
                {project.liveUrl ? (
                  <div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka hasil proyek secara langsung pada tab baru."
                      className="portfolio-primary-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold"
                    >
                      Kunjungi situs proyek <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                      Lihat hasil akhir proyek secara langsung.
                    </p>
                  </div>
                ) : null}
                {project.repositoryUrl ? (
                  <div>
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka repositori kode proyek pada tab baru."
                      className="editorial-link"
                    >
                      <Code2 className="size-4" aria-hidden="true" />
                      Lihat kode sumber <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                      Telusuri struktur dan implementasi kode.
                    </p>
                  </div>
                ) : null}
                {project.documentationUrl ? (
                  <div>
                    <a
                      href={project.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka dokumen pendukung proyek pada tab baru."
                      className="editorial-link"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      Baca dokumentasi <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                      Baca dokumen teknis atau panduan proyek.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="project-visual aspect-[16/11] overflow-hidden rounded-xl border border-border">
            {project.cover ? (
              <Image
                src={project.cover.url}
                alt={project.cover.altText}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <Code2 className="size-12 text-primary/60" aria-hidden="true" />
              </div>
            )}
            {project.cover?.caption ? (
              <p className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/45 px-5 py-3 text-xs text-white backdrop-blur-sm">
                {project.cover.caption}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
