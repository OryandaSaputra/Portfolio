"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  ListTree,
  Mail,
  Puzzle,
  Target,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ProjectGallery } from "@/components/public/projects/project-gallery";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import { PROJECT_CATEGORY_LABELS, type ProjectCategory } from "@/features/projects/categories";
import type {
  PublicAdjacentProjectLink,
  PublicProjectCaseStudy,
} from "@/features/public/projects/types";

type ProjectCaseStudyContentProps = {
  project: PublicProjectCaseStudy;
  previousProject?: PublicAdjacentProjectLink | null;
  nextProject?: PublicAdjacentProjectLink | null;
};

export function ProjectCaseStudyContent({
  project,
  previousProject = null,
  nextProject = null,
}: ProjectCaseStudyContentProps) {
  const { t } = usePublicI18n();
  const isLimited = project.caseStudyVisibility === "limited";
  const hasDetailedSections = Boolean(
    project.details.background ||
    project.details.problem ||
    project.details.solution ||
    project.details.challenges ||
    project.details.learning,
  );

  const tocItems: Array<{ id: string; label: string }> = [
    { id: "section-overview", label: t("Gambaran Umum") },
    ...(!isLimited && project.details.background
      ? [{ id: "section-background", label: t("01 / Konteks Proyek") }]
      : []),
    ...(!isLimited && project.details.problem
      ? [{ id: "section-problem", label: t("02 / Permasalahan") }]
      : []),
    ...(!isLimited && project.details.solution
      ? [{ id: "section-solution", label: t("03 / Solusi") }]
      : []),
    ...(!isLimited && project.details.challenges
      ? [{ id: "section-challenges", label: t("04 / Implementasi") }]
      : []),
    ...(!isLimited && project.details.learning
      ? [{ id: "section-learning", label: t("05 / Pembelajaran") }]
      : []),
    ...(!isLimited && project.gallery.length > 0
      ? [{ id: "section-gallery", label: t("Arsip Visual") }]
      : []),
  ];

  return (
    <div className="editorial-container !block w-full py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="eyebrow text-primary">{t("Studi Proyek / Ringkasan")}</p>
            <h2 className="mt-3 font-display text-3xl leading-none font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
              {t("Mengenal proyek lebih dekat.")}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {isLimited
                ? t(
                    "Proyek ini ditampilkan dengan informasi terbatas. Hanya informasi yang aman untuk dipublikasikan yang tersedia.",
                  )
                : t(
                    "Uraian terstruktur mengenai latar belakang, tantangan, pendekatan, penerapan, dan pembelajaran dari proyek ini.",
                  )}
            </p>
          </div>

          {tocItems.length > 1 ? (
            <nav
              aria-label={t("Daftar isi studi kasus")}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <p className="flex items-center gap-2 font-mono text-[0.65rem] font-semibold tracking-wider text-muted-foreground uppercase">
                <ListTree className="size-3.5 text-primary" aria-hidden="true" />
                {t("Daftar Isi")}
              </p>
              <ul className="mt-3 space-y-1.5">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {project.keyFeatures.length > 0 ? (
            <div className="border-t border-border pt-5">
              <p className="eyebrow text-muted-foreground">{t("Fitur Utama")}</p>
              <ul className="mt-3 space-y-2.5">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <CheckCircle2
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{t(feature)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>

        <div className="min-w-0 space-y-12">
          <section
            id="section-overview"
            aria-labelledby="overview-heading"
            className="scroll-mt-28 border-b border-border pb-9"
          >
            <SectionHeading eyebrow={t("Gambaran Umum")} title={t("Tentang proyek ini.")} />
            <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t(project.fullDescription ?? project.shortDescription)}
            </p>
          </section>

          {!isLimited && hasDetailedSections ? (
            <div className="space-y-10">
              {project.details.background ? (
                <CaseStudyTextSection
                  id="section-background"
                  eyebrow={t("01 / Latar Belakang")}
                  title={t("Konteks Proyek")}
                  icon={<Target className="size-5" aria-hidden="true" />}
                  content={t(project.details.background)}
                />
              ) : null}
              {project.details.problem ? (
                <CaseStudyTextSection
                  id="section-problem"
                  eyebrow={t("02 / Tantangan")}
                  title={t("Permasalahan")}
                  icon={<Puzzle className="size-5" aria-hidden="true" />}
                  content={t(project.details.problem)}
                />
              ) : null}
              {project.details.solution ? (
                <CaseStudyTextSection
                  id="section-solution"
                  eyebrow={t("03 / Pendekatan")}
                  title={t("Solusi")}
                  icon={<Wrench className="size-5" aria-hidden="true" />}
                  content={t(project.details.solution)}
                />
              ) : null}
              {project.details.challenges ? (
                <CaseStudyTextSection
                  id="section-challenges"
                  eyebrow={t("04 / Pertimbangan Implementasi")}
                  title={t("Pertimbangan Implementasi")}
                  icon={<Puzzle className="size-5" aria-hidden="true" />}
                  content={t(project.details.challenges)}
                />
              ) : null}
              {project.details.learning ? (
                <CaseStudyTextSection
                  id="section-learning"
                  eyebrow={t("05 / Refleksi")}
                  title={t("Pembelajaran")}
                  icon={<Lightbulb className="size-5" aria-hidden="true" />}
                  content={t(project.details.learning)}
                />
              ) : null}
            </div>
          ) : null}

          {!isLimited && project.gallery.length > 0 ? (
            <ProjectGallery images={project.gallery} projectName={t(project.name)} />
          ) : null}

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow text-primary">{t("Diskusi Teknis & Peluang")}</p>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-foreground">
                  {t("Tertarik membahas arsitektur atau proyek serupa?")}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {t(
                    "Saya siap menjelaskan keputusan teknis di balik proyek ini atau mendiskusikan peluang tim Anda.",
                  )}
                </p>
              </div>
              <Link
                href="/#contact"
                className="portfolio-primary-button inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <Mail className="size-4" aria-hidden="true" />
                {t("Hubungi Saya")}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {previousProject || nextProject ? (
            <nav
              aria-label={t("Navigasi antar proyek")}
              className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              {previousProject ? (
                <Link
                  href={`/projects/${previousProject.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted-foreground uppercase">
                    <ArrowLeft className="size-3.5 text-primary" aria-hidden="true" />
                    {t("Proyek Sebelumnya")}
                  </span>
                  <span className="mt-2 font-display text-lg font-medium text-foreground transition-colors group-hover:text-primary">
                    {t(previousProject.name)}
                  </span>
                  {previousProject.projectCategory ? (
                    <span className="mt-1 text-xs text-muted-foreground">
                      {PROJECT_CATEGORY_LABELS[previousProject.projectCategory as ProjectCategory]}
                    </span>
                  ) : null}
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted-foreground uppercase">
                    {t("Proyek Berikutnya")}
                    <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="mt-2 font-display text-lg font-medium text-foreground transition-colors group-hover:text-primary">
                    {t(nextProject.name)}
                  </span>
                  {nextProject.projectCategory ? (
                    <span className="mt-1 text-xs text-muted-foreground">
                      {PROJECT_CATEGORY_LABELS[nextProject.projectCategory as ProjectCategory]}
                    </span>
                  ) : null}
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type CaseStudyTextSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  icon: ReactNode;
  content: string;
};

function CaseStudyTextSection({ id, eyebrow, title, icon, content }: CaseStudyTextSectionProps) {
  return (
    <section id={id} className="grid scroll-mt-28 gap-4 sm:grid-cols-[0.28fr_0.72fr] sm:gap-7">
      <div className="flex items-start gap-3">
        <span className="mt-1 text-primary">{icon}</span>
        <p className="eyebrow pt-1 text-muted-foreground">{eyebrow}</p>
      </div>
      <div>
        <h3 className="font-display text-2xl font-medium tracking-[-0.035em] text-foreground sm:text-3xl">
          {title}
        </h3>
        <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
          {content
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
        </div>
      </div>
    </section>
  );
}
