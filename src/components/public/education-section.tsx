"use client";

import { CalendarDays, GraduationCap, Star } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { formatGpaDisplay } from "@/features/public/home/formatters";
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
    <section id="education" className="editorial-section education-section">
      <div className="editorial-container education-layout">
        <SectionHeading
          eyebrow={t(content.eyebrow)}
          index={t(content.index)}
          title={t(content.title)}
        />
        <div className="education-list">
          {educations.map((education) => (
            <article key={education.id} className="education-card">
              <div className="education-card-main">
                <span className="education-icon" aria-hidden="true">
                  <GraduationCap className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="education-institution">{education.institution}</p>
                  <h3 className="education-degree">
                    {t(education.degree)}
                    {education.major ? ` · ${t(education.major)}` : ""}
                  </h3>
                  {education.description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {t(education.description)}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="education-card-meta">
                <span>
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  {education.startYear} — {education.graduationYear ?? t("Sekarang")}
                </span>
                {education.gpa !== null ? (
                  <span>
                    <Star className="size-3.5" aria-hidden="true" />
                    {t("IPK")} {formatGpaDisplay(education.gpa, education.gpaScale)}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
