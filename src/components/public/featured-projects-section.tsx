import Image from "next/image";
import { ArrowUpRight, Code2, ImageIcon } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/public/section-heading";
import type { PublicFeaturedProject } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type FeaturedProjectsSectionProps = {
  projects: PublicFeaturedProject[];
  content: LandingPageContent["projects"];
};

export function FeaturedProjectsSection({ projects, content }: FeaturedProjectsSectionProps) {
  if (projects.length === 0) {
    return (
      <section id="projects" className="editorial-section">
        <div className="editorial-container">
          <SectionHeading
            eyebrow={content.eyebrow}
            index={content.index}
            title={content.emptyTitle}
            description={content.emptyDescription}
          />
          <div className="mt-10 flex flex-col gap-3 border-y border-border py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">{content.emptyNote}</p>
            <Link href="/projects" className="editorial-link w-fit shrink-0">
              {content.allProjectsLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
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
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={content.eyebrow}
            index={content.index}
            title={content.title}
            description={content.description}
          />
          <div className="w-fit shrink-0">
            <Link href="/projects" className="editorial-link">
              {content.allProjectsLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
              {content.allProjectsDescription}
            </p>
          </div>
        </div>

        <article className="project-card group mt-8 grid overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="project-visual aspect-[16/10] min-h-[17rem] lg:aspect-auto lg:min-h-[26rem]">
            {featured.cover ? (
              <Image
                src={featured.cover.url}
                alt={featured.cover.altText}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                <ImageIcon className="size-12 text-primary/60" aria-hidden="true" />
              </div>
            )}
            <span className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
              {featured.isFeatured ? "PROYEK UNGGULAN / 01" : "PROYEK / 01"}
            </span>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap gap-2 text-[0.68rem] text-muted-foreground">
                {featured.projectType ? <span>{featured.projectType}</span> : null}
                {featured.organization ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{featured.organization}</span>
                  </>
                ) : null}
              </div>
              <h3 className="mt-5 font-display text-4xl leading-[0.98] font-medium tracking-[-0.04em] text-foreground sm:text-5xl">
                {featured.name}
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                {featured.shortDescription}
              </p>
              {featured.role ? (
                <div className="mt-7 border-t border-border pt-4">
                  <p className="eyebrow text-muted-foreground">Peran dan kontribusi</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{featured.role}</p>
                </div>
              ) : null}
            </div>
            <div>
              {featured.technologies.length > 0 ? (
                <div className="mt-7 flex flex-wrap gap-x-3 gap-y-2">
                  {featured.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="font-mono text-[0.62rem] text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-4">
                {canOpenFeatured ? (
                  <div>
                    <Link
                      href={`/projects/${featured.slug}`}
                      title="Baca latar belakang, proses pengerjaan, peran, dan hasil proyek ini."
                      className="portfolio-primary-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                    >
                      Lihat detail proyek <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-2 max-w-56 text-xs leading-5 text-muted-foreground">
                      Pelajari tujuan, proses, kontribusi, dan hasil pekerjaan.
                    </p>
                  </div>
                ) : null}
                {featured.liveUrl ? (
                  <div>
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka situs atau hasil proyek pada tab baru."
                      className="editorial-link"
                    >
                      Kunjungi situs proyek <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <p className="mt-2 max-w-48 text-xs leading-5 text-muted-foreground">
                      Lihat hasil proyek secara langsung.
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {others.map((project, index) => {
              const canOpen = project.caseStudyVisibility !== "private";
              return (
                <article
                  key={project.id}
                  className="project-card group overflow-hidden rounded-2xl border border-border bg-card transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="project-visual aspect-[16/9]">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={project.cover.altText}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-muted">
                        <Code2 className="size-9 text-primary/60" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
                      {project.isFeatured ? "PROYEK UNGGULAN / " : "PROYEK / "}
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-5 sm:p-7">
                    <p className="eyebrow text-muted-foreground">
                      {project.projectType ?? "Proyek"}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {project.shortDescription}
                    </p>
                    {project.technologies.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                        {project.technologies.slice(0, 5).map((technology) => (
                          <span
                            key={technology}
                            className="font-mono text-[0.62rem] text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <div className="mt-6 flex flex-wrap gap-4">
                      {canOpen ? (
                        <div>
                          <Link
                            href={`/projects/${project.slug}`}
                            title="Baca penjelasan lengkap mengenai proyek ini."
                            className="editorial-link"
                          >
                            Baca detail proyek{" "}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </Link>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Lihat proses dan kontribusi proyek.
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
                            Lihat kode sumber <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Telusuri kode dan implementasinya.
                          </p>
                        </div>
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
