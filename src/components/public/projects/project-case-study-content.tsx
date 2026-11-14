import { CheckCircle2, Lightbulb, Puzzle, Target, Wrench } from "lucide-react";
import type { ReactNode } from "react";

import { ProjectGallery } from "@/components/public/projects/project-gallery";
import { SectionHeading } from "@/components/public/section-heading";
import type { PublicProjectCaseStudy } from "@/features/public/projects/types";

type ProjectCaseStudyContentProps = { project: PublicProjectCaseStudy };

export function ProjectCaseStudyContent({ project }: ProjectCaseStudyContentProps) {
  const isLimited = project.caseStudyVisibility === "limited";
  const hasDetailedSections = Boolean(
    project.details.background ||
    project.details.problem ||
    project.details.solution ||
    project.details.challenges ||
    project.details.learning,
  );

  return (
    <div className="editorial-container grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-primary">Studi Proyek / Ringkasan</p>
        <h2 className="mt-4 font-display text-4xl leading-none font-medium tracking-[-0.04em] text-foreground">
          Mengenal proyek lebih dekat.
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          {isLimited
            ? "Proyek ini ditampilkan dengan informasi terbatas. Hanya informasi yang aman untuk dipublikasikan yang tersedia."
            : "Uraian terstruktur mengenai latar belakang, tantangan, pendekatan, penerapan, dan pembelajaran dari proyek ini."}
        </p>
        {project.keyFeatures.length > 0 ? (
          <div className="mt-8 border-t border-border pt-6">
            <p className="eyebrow text-muted-foreground">Fitur Utama</p>
            <ul className="mt-4 space-y-3">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>

      <div className="min-w-0 space-y-16">
        <section aria-labelledby="overview-heading" className="border-b border-border pb-12">
          <SectionHeading eyebrow="Gambaran Umum" title="Tentang proyek ini." />
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            {project.fullDescription ?? project.shortDescription}
          </p>
        </section>

        {!isLimited && hasDetailedSections ? (
          <div className="space-y-14">
            {project.details.background ? (
              <CaseStudyTextSection
                eyebrow="01 / Latar Belakang"
                title="Konteks Proyek"
                icon={<Target className="size-5" aria-hidden="true" />}
                content={project.details.background}
              />
            ) : null}
            {project.details.problem ? (
              <CaseStudyTextSection
                eyebrow="02 / Tantangan"
                title="Permasalahan"
                icon={<Puzzle className="size-5" aria-hidden="true" />}
                content={project.details.problem}
              />
            ) : null}
            {project.details.solution ? (
              <CaseStudyTextSection
                eyebrow="03 / Pendekatan"
                title="Solusi"
                icon={<Wrench className="size-5" aria-hidden="true" />}
                content={project.details.solution}
              />
            ) : null}
            {project.details.challenges ? (
              <CaseStudyTextSection
                eyebrow="04 / Penerapan"
                title="Tantangan Pelaksanaan"
                icon={<Puzzle className="size-5" aria-hidden="true" />}
                content={project.details.challenges}
              />
            ) : null}
            {project.details.learning ? (
              <CaseStudyTextSection
                eyebrow="05 / Refleksi"
                title="Pembelajaran"
                icon={<Lightbulb className="size-5" aria-hidden="true" />}
                content={project.details.learning}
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
    <section className="grid gap-5 sm:grid-cols-[0.28fr_0.72fr] sm:gap-8">
      <div className="flex items-start gap-3">
        <span className="mt-1 text-primary">{icon}</span>
        <p className="eyebrow pt-1 text-muted-foreground">{eyebrow}</p>
      </div>
      <div>
        <h3 className="font-display text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl">
          {title}
        </h3>
        <div className="mt-5 space-y-4 text-base leading-8 text-muted-foreground">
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
