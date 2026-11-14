"use client";

import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicEducation } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type EducationSectionProps = {
  educations: PublicEducation[];
  content: LandingPageContent["education"];
};

export function EducationSection({ educations, content }: EducationSectionProps) {
  const { t } = usePublicI18n();
  if (educations.length === 0) return null;

  return (
    <section id="education" className="editorial-section bg-card/40">
      <div className="editorial-container grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <SectionHeading eyebrow={t(content.eyebrow)} index={t(content.index)} title={t(content.title)} />
        <div className="border-t border-border">
          {educations.map((education, index) => (
            <article
              key={education.id}
              className="grid gap-3 border-b border-border py-5 sm:grid-cols-[0.22fr_0.78fr] sm:gap-7 sm:py-6"
            >
              <p className="font-mono text-xs text-primary">
                {education.startYear} — {education.graduationYear ?? t("Sekarang")}
              </p>
              <div className="flex gap-4">
                <GraduationCap className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-primary">{education.institution}</p>
                  <h3 className="mt-1 font-display text-xl font-medium text-foreground sm:text-2xl">
                    {t(education.degree)}
                    {education.major ? ` · ${t(education.major)}` : ""}
                  </h3>
                  {education.gpa !== null ? (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {t("IPK")} {education.gpa}/{education.gpaScale}
                    </p>
                  ) : null}
                  {education.description ? (
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                      {t(education.description)}
                    </p>
                  ) : null}
                </div>
              </div>
              {index === educations.length - 1 ? (
                <span className="sr-only">{t("Riwayat pendidikan terbaru")}</span>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
