"use client";

import { ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import type { PublicFeaturedProject, PublicSkillCategory } from "@/features/public/home/types";
import {
  findMatchingProjectsForCategory,
  findMatchingProjectsForSkill,
} from "@/features/public/projects/tech-matching";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type SkillsSectionProps = {
  categories: PublicSkillCategory[];
  projects?: PublicFeaturedProject[];
  content: LandingPageContent["skills"];
};

export function SkillsSection({ categories, projects = [], content }: SkillsSectionProps) {
  const { t } = usePublicI18n();
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("all");

  const visibleCategories = useMemo(
    () => categories.filter((category) => category.skills.length > 0),
    [categories],
  );

  const effectiveCategorySlug =
    activeCategorySlug === "all" ||
    visibleCategories.some((category) => category.slug === activeCategorySlug)
      ? activeCategorySlug
      : "all";

  const filteredCategories = useMemo(
    () =>
      effectiveCategorySlug === "all"
        ? visibleCategories
        : visibleCategories.filter((category) => category.slug === effectiveCategorySlug),
    [effectiveCategorySlug, visibleCategories],
  );

  const totalSkills = useMemo(
    () => visibleCategories.reduce((sum, category) => sum + category.skills.length, 0),
    [visibleCategories],
  );

  if (visibleCategories.length === 0) return null;

  const showCategoryFilters = visibleCategories.length > 1;

  return (
    <section id="expertise" className="editorial-section !block w-full">
      <div className="editorial-container !block w-full">
        <div className="flex w-full flex-col gap-7">
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="min-w-0 lg:max-w-lg">
              <SectionHeading
                eyebrow={t(content.eyebrow)}
                index={t(content.index)}
                title={t(content.title)}
              />
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              {t(content.description)}
            </p>
          </div>

          {showCategoryFilters ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t("Filter kategori keahlian")}
            >
              <button
                type="button"
                onClick={() => setActiveCategorySlug("all")}
                aria-pressed={effectiveCategorySlug === "all"}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                  effectiveCategorySlug === "all"
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {t("Semua")}
                <span
                  className={
                    effectiveCategorySlug === "all" ? "text-background/75" : "text-muted-foreground"
                  }
                >
                  {totalSkills}
                </span>
              </button>

              {visibleCategories.map((category) => {
                const isActive = effectiveCategorySlug === category.slug;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategorySlug(category.slug)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {t(category.name)}
                    <span className={isActive ? "text-background/75" : "text-muted-foreground"}>
                      {category.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category, index) => {
              const matchedProjects = findMatchingProjectsForCategory(
                category.skills.map((skill) => skill.name),
                projects,
              );

              return (
                <article
                  key={category.id}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-card)] sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[0.68rem] font-medium text-muted-foreground">
                        {category.skills.length} {t("keahlian")}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl leading-snug font-medium text-foreground">
                      {t(category.name)}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.skills.map((skill) => {
                        const proof = findMatchingProjectsForSkill(skill.name, projects);

                        if (proof.matchedTechName && proof.projects.length > 0) {
                          return (
                            <Link
                              key={skill.id}
                              href={`/projects?tech=${encodeURIComponent(proof.matchedTechName)}`}
                              title={`${t("Lihat proyek yang menggunakan")} ${skill.name}`}
                              className="group inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                              <span>{t(skill.name)}</span>
                              <ArrowUpRight
                                className="size-3 text-primary transition-colors group-hover:text-primary-foreground"
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        }

                        return (
                          <span
                            key={skill.id}
                            className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {t(skill.name)}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {matchedProjects.length > 0 ? (
                    <div className="mt-5 border-t border-border pt-3.5">
                      <p className="flex items-center gap-1.5 font-mono text-[0.65rem] font-semibold tracking-wider text-muted-foreground uppercase">
                        <Layers className="size-3 text-primary" aria-hidden="true" />
                        {t("Dipakai di")}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                        {matchedProjects.slice(0, 3).map((project) =>
                          project.caseStudyVisibility !== "private" ? (
                            <Link
                              key={project.id}
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >
                              <span className="max-w-[200px] truncate">{t(project.name)}</span>
                              <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
                            </Link>
                          ) : (
                            <span
                              key={project.id}
                              className="max-w-[200px] truncate text-xs text-muted-foreground"
                            >
                              {t(project.name)}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

//
