import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import type { PublicEducation } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type EducationSectionProps = {
  educations: PublicEducation[];
  content: LandingPageContent["education"];
};

export function EducationSection({ educations, content }: EducationSectionProps) {
  if (educations.length === 0) return null;

  return (
    <section id="education" className="editorial-section bg-card/40">
      <div className="editorial-container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <SectionHeading eyebrow={content.eyebrow} index={content.index} title={content.title} />
        <div className="border-t border-border">
          {educations.map((education, index) => (
            <article
              key={education.id}
              className="grid gap-3 border-b border-border py-6 sm:grid-cols-[0.22fr_0.78fr] sm:gap-8 sm:py-8"
            >
              <p className="font-mono text-xs text-primary">
                {education.startYear} — {education.graduationYear ?? "Sekarang"}
              </p>
              <div className="flex gap-4">
                <GraduationCap className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-primary">{education.institution}</p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-foreground sm:text-3xl">
                    {education.degree}
                    {education.major ? ` · ${education.major}` : ""}
                  </h3>
                  {education.gpa !== null ? (
                    <p className="mt-2 text-xs text-muted-foreground">
                      IPK {education.gpa}/{education.gpaScale}
                    </p>
                  ) : null}
                  {education.description ? (
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                      {education.description}
                    </p>
                  ) : null}
                </div>
              </div>
              {index === educations.length - 1 ? (
                <span className="sr-only">Riwayat pendidikan terbaru</span>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
