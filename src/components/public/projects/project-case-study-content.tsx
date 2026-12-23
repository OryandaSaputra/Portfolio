"use client";

import { CheckCircle2, Lightbulb, Puzzle, Target, Wrench } from "lucide-react";
import type { ReactNode } from "react";

import { ProjectGallery } from "@/components/public/projects/project-gallery";
import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicProjectCaseStudy } from "@/features/public/projects/types";

type ProjectCaseStudyContentProps = { project: PublicProjectCaseStudy };

export function ProjectCaseStudyContent({ project }: ProjectCaseStudyContentProps) {
  const { t } = usePublicI18n();
  const isLimited = project.caseStudyVisibility === "limited";
  const hasDetailedSections = Boolean(
    project.details.background ||
    project.details.problem ||
    project.details.solution ||
    project.details.challenges ||
    project.details.learning,
  );

  return (
    <div className="editorial-container grid gap-10 py-10 sm:py-14 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16">
      <aside className="lg:sticky lg:top-28 lg:self-start">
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
        {project.keyFeatures.length > 0 ? (
          <div className="mt-6 border-t border-border pt-5">
            <p className="eyebrow text-muted-foreground">{t("Fitur Utama")}</p>
            <ul className="mt-3 space-y-2.5">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{t(feature)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>

      <div className="min-w-0 space-y-12">
        <section aria-labelledby="overview-heading" className="border-b border-border pb-9">
          <SectionHeading eyebrow={t("Gambaran Umum")} title={t("Tentang proyek ini.")} />
          <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {t(project.fullDescription ?? project.shortDescription)}
          </p>
        </section>

        {!isLimited && hasDetailedSections ? (
          <div className="space-y-10">
            {project.details.background ? (
              <CaseStudyTextSection
                eyebrow={t("01 / Latar Belakang")}
                title={t("Konteks Proyek")}
                icon={<Target className="size-5" aria-hidden="true" />}
                content={t(project.details.background)}
              />
            ) : null}
            {project.details.problem ? (
              <CaseStudyTextSection
                eyebrow={t("02 / Tantangan")}
                title={t("Permasalahan")}
                icon={<Puzzle className="size-5" aria-hidden="true" />}
                content={t(project.details.problem)}
              />
            ) : null}
            {project.details.solution ? (
              <CaseStudyTextSection
                eyebrow={t("03 / Pendekatan")}
                title={t("Solusi")}
                icon={<Wrench className="size-5" aria-hidden="true" />}
                content={t(project.details.solution)}
              />
            ) : null}
            {project.details.challenges ? (
              <CaseStudyTextSection
                eyebrow={t("04 / Pertimbangan Implementasi")}
                title={t("Pertimbangan Implementasi")}
                icon={<Puzzle className="size-5" aria-hidden="true" />}
                content={t(project.details.challenges)}
              />
            ) : null}
            {project.details.learning ? (
              <CaseStudyTextSection
                eyebrow={t("05 / Refleksi")}
                title={t("Pembelajaran")}
                icon={<Lightbulb className="size-5" aria-hidden="true" />}
                content={t(project.details.learning)}
              />
            ) : null}
          </div>
        ) : null}

        {!isLimited && project.gallery.length > 0 ? (
          <ProjectGallery images={project.gallery} />
        ) : null}
      </div>
    </div>
  );
}

type CaseStudyTextSectionProps = {
  eyebrow: string;
  title: string;
  icon: ReactNode;
  content: string;
};

function CaseStudyTextSection({ eyebrow, title, icon, content }: CaseStudyTextSectionProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-[0.28fr_0.72fr] sm:gap-7">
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
