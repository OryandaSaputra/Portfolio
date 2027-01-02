"use client";

import { ArrowUpRight, ChevronDown, Code2, Search, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import {
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
} from "@/features/projects/categories";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { resolveInitialTechnologyFilter } from "@/features/public/projects/tech-matching";
import type { PublicProjectSummary } from "@/features/public/projects/types";
import { normalizeProjectSearchValue } from "@/features/public/projects/utils";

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
          <div className={styles.projectGrid}>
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
              const visibleTechnologies = project.technologies.slice(0, 3);
              const hasActions =
                canOpenCaseStudy || Boolean(project.liveUrl) || Boolean(project.repositoryUrl);

              return (
                <article key={project.id} className={styles.card}>
                  <div className={styles.cardVisual}>
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={t(project.cover.altText)}
                        fill
                        quality={82}
                        sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        className={styles.cardImage}
                      />
                    ) : (
                      <div className={styles.cardPlaceholder}>
                        <Code2 className={styles.placeholderIcon} aria-hidden="true" />
                      </div>
                    )}
                    <span className={styles.cardNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      {categoryLabel ? (
                        <span className={styles.categoryBadge}>{categoryLabel}</span>
                      ) : null}
                      {project.projectType ? (
                        <span className={styles.projectType}>{project.projectType}</span>
                      ) : null}
                    </div>

                    <h2 className={styles.cardTitle}>{project.name}</h2>

                    {project.organization || dateRange ? (
                      <p className={styles.cardOrganization}>
                        {[project.organization, dateRange].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}

                    <p className={styles.cardDescription}>{project.shortDescription}</p>

                    {project.role ? (
                      <p className={styles.cardRole}>
                        <strong>{t("Peran:")}</strong> {project.role}
                      </p>
                    ) : null}

                    {project.technologies.length > 0 ? (
                      <div
                        className={styles.technologyList}
                        role="list"
                        aria-label="Teknologi proyek"
                      >
                        {visibleTechnologies.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleTechnologyChange(item)}
                            className={`${styles.technologyTag} cursor-pointer transition-colors hover:border-primary/50 hover:text-primary`}
                            role="listitem"
                          >
                            {item}
                          </button>
                        ))}
                        {project.technologies.length > visibleTechnologies.length ? (
                          <span
                            className={`${styles.technologyTag} ${styles.technologyMore}`}
                            role="listitem"
                          >
                            +{project.technologies.length - visibleTechnologies.length}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    {hasActions ? (
                      <div className={styles.cardActions}>
                        {canOpenCaseStudy ? (
                          <Link
                            href={`/projects/${project.slug}`}
                            title="Baca detail studi kasus proyek."
                            className={`editorial-link ${styles.actionLink}`}
                          >
                            Detail proyek
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`editorial-link ${styles.actionLink}`}
                          >
                            Demo
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        ) : null}
                        {project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`editorial-link ${styles.actionLink}`}
                          >
                            GitHub
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

//
