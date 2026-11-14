import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import type { PublicSkillCategory } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type SkillsSectionProps = {
  categories: PublicSkillCategory[];
  content: LandingPageContent["skills"];
};

export function SkillsSection({ categories, content }: SkillsSectionProps) {
  if (categories.length === 0) return null;

  return (
    <section id="expertise" className="editorial-section bg-card/45">
      <div className="editorial-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow={content.eyebrow} index={content.index} title={content.title} />
          <p className="max-w-xl pb-1 text-sm leading-7 text-muted-foreground sm:text-base">
            {content.description}
          </p>
        </div>

        <div className="mt-12 border-t border-border">
          {categories.map((category, index) => (
            <article
              key={category.id}
              className="grid gap-5 border-b border-border py-7 md:grid-cols-[0.28fr_0.72fr] md:gap-10 md:py-9"
            >
              <div className="flex items-start gap-4">
                <span className="section-index pt-1">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl leading-tight font-medium text-foreground sm:text-3xl">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {category.skills.length}{" "}
                    {category.skills.length === 1 ? "keahlian" : "keahlian"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-2 border-b border-border/80 pb-1 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:text-base"
                  >
                    {skill.name}
                    {skillIndex < category.skills.length - 1 ? (
                      <span className="text-primary/60" aria-hidden="true">
                        /
                      </span>
                    ) : null}
                  </span>
                ))}
                <ArrowUpRight className="ml-1 size-4 text-muted-foreground" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
