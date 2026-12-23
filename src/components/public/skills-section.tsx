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
    <section id="expertise" className="editorial-section skills-section">
      <div className="editorial-container skills-layout">
        <div className="skills-intro">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(content.title)}
          />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            {t(content.description)}
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((category, index) => (
            <article key={category.id} className="skill-category-card">
              <div className="skill-card-topline">
                <span className="section-index">{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </div>
              <h3>{t(category.name)}</h3>
              <p className="skill-count">
                {category.skills.length} {t("keahlian")}
              </p>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill.id}>{t(skill.name)}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
