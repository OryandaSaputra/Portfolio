"use client";

import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  ExternalLink,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { ProjectMediaFrame } from "@/components/public/projects/project-media-frame";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import {
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
} from "@/features/projects/categories";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { buildProjectSpecHighlights } from "@/features/public/projects/highlights";
import { resolveInitialTechnologyFilter } from "@/features/public/projects/tech-matching";
import type { PublicProjectSummary } from "@/features/public/projects/types";
import { normalizeProjectSearchValue } from "@/features/public/projects/utils";
import { trackPortfolioEvent } from "@/lib/analytics";

import styles from "./project-catalog.module.css";

type ProjectCategoryFilter = "semua" | ProjectCategory;

type ProjectCatalogProps = {
  projects: PublicProjectSummary[];
  initialQuery?: string;
  initialTechnology?: string;
  initialCategory?: ProjectCategoryFilter;
};

export function ProjectCatalog({
  projects,
  initialQuery = "",
  initialTechnology = "",
  initialCategory = "semua",
}: ProjectCatalogProps) {
  const { language, t } = usePublicI18n();

  const technologies = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.technologies))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [projects],
  );

  const [query, setQuery] = useState(initialQuery);
  const [technology, setTechnology] = useState(() =>
    resolveInitialTechnologyFilter(initialTechnology, technologies),
  );
  const [category, setCategory] = useState<ProjectCategoryFilter>(initialCategory);

  const syncUrlParams = (next: { q: string; tech: string; category: ProjectCategoryFilter }) => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.tech !== "all") params.set("tech", next.tech);
    if (next.category !== "semua") params.set("category", next.category);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrlParams({ q: value, tech: technology, category });
  };

  const handleTechnologyChange = (value: string) => {
    setTechnology(value);
    syncUrlParams({ q: query, tech: value, category });
  };

  const handleCategoryChange = (value: ProjectCategoryFilter) => {
    setCategory(value);
    syncUrlParams({ q: query, tech: technology, category: value });
  };

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeProjectSearchValue(query);

    return projects.filter((project) => {
      if (category !== "semua" && project.projectCategory !== category) return false;
      if (technology !== "all" && !project.technologies.includes(technology)) return false;
      if (!normalizedQuery) return true;

      const categoryLabel = project.projectCategory
        ? PROJECT_CATEGORY_LABELS[project.projectCategory]
        : "";
      const haystack = normalizeProjectSearchValue(
        [
          project.name,
          project.projectType ?? "",
          categoryLabel,
          project.organization ?? "",
          project.shortDescription,
          project.role ?? "",
          ...project.technologies,
        ].join(" "),
      );

      return haystack.includes(normalizedQuery);
    });
  }, [projects, query, technology, category]);

  const hasActiveFilter = query.trim().length > 0 || technology !== "all" || category !== "semua";

  const clearFilters = () => {
    setQuery("");
    setTechnology("all");
    setCategory("semua");
    syncUrlParams({ q: "", tech: "all", category: "semua" });
  };

  const nonEmptyCategories = useMemo(
    () =>
      PROJECT_CATEGORIES.map((item) => ({
        value: item,
        label: PROJECT_CATEGORY_LABELS[item],
        count: projects.filter((project) => project.projectCategory === item).length,
      })).filter((entry) => entry.count > 0),
    [projects],
  );

  const categoryFilters: Array<{ value: ProjectCategoryFilter; label: string; count: number }> = [
    { value: "semua", label: "Semua kategori", count: projects.length },
    ...nonEmptyCategories,
  ];

  return (
    <div className={styles.catalog}>
      <section aria-label="Pencarian dan filter proyek" className={styles.filterPanel}>
        <div className={styles.filterToolbar}>
          <div className={`${styles.filterField} ${styles.searchField}`}>
            <label htmlFor="projectSearch" className={styles.fieldLabel}>
              <Search className={styles.fieldIcon} aria-hidden="true" />
              Cari proyek
            </label>
            <div className={styles.fieldControl}>
              <input
                id="projectSearch"
                type="search"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
                placeholder="Nama proyek, organisasi, atau teknologi..."
                className={styles.searchInput}
              />
            </div>
          </div>

          <div className={styles.filterField}>
            <label htmlFor="projectTechnology" className={styles.fieldLabel}>
              <SlidersHorizontal className={styles.fieldIcon} aria-hidden="true" />
              Saring berdasarkan teknologi
            </label>
            <div className={`${styles.fieldControl} ${styles.technologyControl}`}>
              <Code2 className={styles.fieldIcon} aria-hidden="true" />
              <select
                id="projectTechnology"
                value={technology}
                onChange={(event) => handleTechnologyChange(event.target.value)}
                className={styles.technologySelect}
              >
                <option value="all">Semua teknologi</option>
                {technologies.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className={styles.selectChevron} aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilter}
            title="Hapus kata kunci dan seluruh filter proyek."
            className={styles.resetButton}
          >
            <X size={15} aria-hidden="true" />
            Hapus filter
          </button>
        </div>

        {nonEmptyCategories.length > 1 ? (
          <div className={styles.categoryFilters}>
            <p className={styles.categoryHeading}>Kategori proyek</p>
            <div className={styles.categoryList} role="group" aria-label="Filter kategori proyek">
              {categoryFilters.map((filter) => {
                const isActive = category === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => handleCategoryChange(filter.value)}
                    aria-pressed={isActive}
                    className={`${styles.categoryButton} ${
                      isActive ? styles.categoryButtonActive : ""
                    }`}
                  >
                    {filter.label}
                    <span className={styles.categoryCount}>{filter.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className={styles.filterSummary}>
          <p className={styles.resultCount} aria-live="polite" aria-atomic="true">
            <span className={styles.resultDot} aria-hidden="true" />
            Menampilkan <strong>{filtered.length}</strong> dari <strong>{projects.length}</strong>{" "}
            proyek.
          </p>
          {hasActiveFilter ? (
            <p className={styles.filterHint}>Filter aktif diterapkan secara langsung.</p>
          ) : null}
        </div>
      </section>

      <div id="project-results">
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>{t("Proyek tidak ditemukan.")}</p>
            <p className={styles.emptyDescription}>
              {t("Coba kata kunci lain atau hapus saringan untuk melihat seluruh proyek.")}
            </p>
            <button type="button" onClick={clearFilters} className={styles.emptyAction}>
              <X size={15} aria-hidden="true" />
              Hapus filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filtered.map((project, index) => {
              const dateRange = project.startDate
                ? project.endDate
                  ? `${formatPublicMonthYear(project.startDate, language)} – ${formatPublicMonthYear(project.endDate, language)}`
                  : formatPublicMonthYear(project.startDate, language)
                : null;
              const canOpenCaseStudy = project.caseStudyVisibility !== "private";
              const categoryLabel = project.projectCategory
                ? PROJECT_CATEGORY_LABELS[project.projectCategory]
                : null;
              const specs = buildProjectSpecHighlights({
                projectCategory: project.projectCategory,
                projectType: project.projectType,
                organization: project.organization,
                role: project.role,
                keyFeatures: project.keyFeatures,
                technologies: project.technologies,
                liveUrl: project.liveUrl,
                repositoryUrl: project.repositoryUrl,
                caseStudyVisibility: project.caseStudyVisibility,
              });
              const showcaseImages =
                project.media.length > 0 ? project.media : project.cover ? [project.cover] : [];
              const hasActions =
                canOpenCaseStudy || Boolean(project.liveUrl) || Boolean(project.repositoryUrl);

              return (
                <article
                  key={project.id}
                  className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-[border-color] duration-300 hover:border-primary/40 sm:p-6"
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {categoryLabel ? (
                          <span className="rounded-full border border-primary/25 bg-primary/5 px-2.5 py-0.5 text-[0.68rem] font-semibold text-primary">
                            {categoryLabel}
                          </span>
                        ) : null}
                        {project.projectType ? (
                          <span className="text-xs text-muted-foreground">
                            {t(project.projectType)}
                          </span>
                        ) : null}
                      </div>
                      {dateRange ? (
                        <span className="font-mono text-[0.68rem] text-muted-foreground">
                          {dateRange}
                        </span>
                      ) : null}
                    </div>

                    <ProjectMediaFrame
                      projectName={t(project.name)}
                      projectSlug={project.slug}
                      liveUrl={project.liveUrl}
                      images={showcaseImages}
                      sizes="(min-width: 1024px) 44vw, 100vw"
                    />

                    <div className="mt-5">
                      <h2 className="font-display text-2xl leading-snug font-medium text-foreground">
                        {canOpenCaseStudy ? (
                          <Link
                            href={`/projects/${project.slug}`}
                            onClick={() =>
                              trackPortfolioEvent("project_view", {
                                slug: project.slug,
                                source: "catalog_title",
                              })
                            }
                            className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                          >
                            {t(project.name)}
                          </Link>
                        ) : (
                          t(project.name)
                        )}
                      </h2>

                      {project.organization ? (
                        <p className="mt-1 text-xs font-medium text-primary">
                          {project.organization}
                        </p>
                      ) : null}

                      <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                        {t(project.shortDescription)}
                      </p>

                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-xl border border-border bg-background/75 px-3 py-2"
                          >
                            <p className="font-mono text-[0.6rem] font-medium tracking-wider text-muted-foreground uppercase">
                              {t(spec.label)}
                            </p>
                            <p className="mt-0.5 truncate text-xs font-semibold text-foreground">
                              {t(spec.value)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {project.technologies.length > 0 ? (
                        <div
                          className="mt-4 flex flex-wrap gap-1.5"
                          role="list"
                          aria-label="Teknologi proyek"
                        >
                          {project.technologies.slice(0, 5).map((item) => {
                            const isTechActive = technology === item;

                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => handleTechnologyChange(isTechActive ? "all" : item)}
                                role="listitem"
                                className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                                  isTechActive
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                          {project.technologies.length > 5 ? (
                            <span
                              className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[0.68rem] text-muted-foreground"
                              role="listitem"
                            >
                              +{project.technologies.length - 5}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {hasActions ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                      {canOpenCaseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          onClick={() =>
                            trackPortfolioEvent("project_view", {
                              slug: project.slug,
                              source: "catalog_cta",
                            })
                          }
                          title="Baca detail studi kasus proyek."
                          className="portfolio-primary-button inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          {t("Baca Studi Kasus")}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackPortfolioEvent("project_demo_click", {
                              slug: project.slug,
                              source: "catalog",
                            })
                          }
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                          {t("Demo Live")}
                        </a>
                      ) : null}
                      {project.repositoryUrl ? (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackPortfolioEvent("project_repo_click", {
                              slug: project.slug,
                              source: "catalog",
                            })
                          }
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          <Code2 className="size-3.5" aria-hidden="true" />
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
