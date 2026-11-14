"use client";

import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicSkillCategory } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type SkillsSectionProps = {
  categories: PublicSkillCategory[];
  content: LandingPageContent["skills"];
};

export function SkillsSection({ categories, content }: SkillsSectionProps) {
  const { t } = usePublicI18n();
  if (categories.length === 0) return null;

  return (
    <section id="expertise" className="editorial-section bg-card/45">
      <div className="editorial-container">
        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <SectionHeading eyebrow={t(content.eyebrow)} index={t(content.index)} title={t(content.title)} />
          <p className="max-w-xl pb-1 text-sm leading-7 text-muted-foreground sm:text-base">
            {t(content.description)}
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <article
              key={category.id}
              className="skill-category-card group min-w-0 rounded-2xl border border-border bg-background/65 p-5 transition-[border-color,background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/45 hover:bg-card hover:shadow-[var(--shadow-card)] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="section-index">{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl leading-tight font-medium text-foreground sm:text-2xl">
                {t(category.name)}
              </h3>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {category.skills.length} {t("keahlian")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {t(skill.name)}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
