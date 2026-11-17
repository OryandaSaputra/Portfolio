"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, Code2, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import type { PublicProjectSummary } from "@/features/public/projects/types";
import { normalizeProjectSearchValue } from "@/features/public/projects/utils";
import {
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
} from "@/features/projects/categories";

type ProjectCatalogProps = { projects: PublicProjectSummary[] };
type ProjectCategoryFilter = "semua" | ProjectCategory;

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  const { language } = usePublicI18n();
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("all");
  const [category, setCategory] = useState<ProjectCategoryFilter>("semua");

  const technologies = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.technologies))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [projects],
  );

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
  };

  const categoryFilters: Array<{ value: ProjectCategoryFilter; label: string; count: number }> = [
    { value: "semua", label: "Semua kategori", count: projects.length },
    ...PROJECT_CATEGORIES.map((item) => ({
      value: item,
      label: PROJECT_CATEGORY_LABELS[item],
      count: projects.filter((project) => project.projectCategory === item).length,
    })),
  ];

  return (
    <div className="space-y-7">
      <section
        aria-label="Pencarian dan filter proyek"
        className="rounded-2xl border border-border bg-secondary p-4 shadow-[0_14px_36px_rgba(29,27,24,0.07)] sm:p-5 lg:p-6 dark:shadow-[0_14px_36px_rgba(0,0,0,0.24)]"
      >
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,0.42fr)_auto] lg:items-end">
          <div className="min-w-0 space-y-2">
            <label htmlFor="projectSearch" className="eyebrow block text-primary">
              Cari proyek
            </label>
            <div className="group flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-4 transition duration-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Search className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <input
                id="projectSearch"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nama proyek, organisasi, atau teknologi..."
                className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground/85 focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-2">
            <label htmlFor="projectTechnology" className="eyebrow flex items-center gap-2 text-primary">
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Saring berdasarkan teknologi
            </label>
            <div className="relative flex h-12 items-center rounded-xl border border-input bg-card transition duration-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Code2 className="pointer-events-none absolute left-4 size-4 text-primary" aria-hidden="true" />
              <select
                id="projectTechnology"
                value={technology}
                onChange={(event) => setTechnology(event.target.value)}
                className="h-full w-full cursor-pointer appearance-none rounded-xl border-0 bg-transparent py-0 pr-10 pl-11 text-sm font-medium text-foreground outline-none focus:outline-none focus:ring-0"
              >
                <option value="all">Semua teknologi</option>
                {technologies.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 size-4 text-foreground" aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilter}
            title="Hapus kata kunci dan seluruh filter proyek."
            className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition duration-200 lg:w-auto ${
              hasActiveFilter
                ? "border-foreground bg-foreground text-background shadow-sm hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                : "border-input bg-card text-secondary-foreground"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <X className="size-4" aria-hidden="true" />
            Hapus filter
          </button>
        </div>

        <div className="mt-5 border-t border-border/80 pt-4">
          <p className="eyebrow mb-2.5 text-muted-foreground">Kategori proyek</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
            {categoryFilters.map((filter) => {
              const isActive = category === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setCategory(filter.value)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {filter.label}
                  <span className={isActive ? "text-background/70" : "text-muted-foreground"}>
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-card px-3.5 py-2 text-xs text-foreground" aria-live="polite" aria-atomic="true">
            <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Menampilkan <span className="font-bold tabular-nums">{filtered.length}</span> dari{" "}
            <span className="font-bold tabular-nums">{projects.length}</span> proyek.
          </p>
          {hasActiveFilter ? (
            <p className="text-xs text-muted-foreground">Filter aktif akan diterapkan secara langsung.</p>
          ) : null}
        </div>
      </section>

      <div id="project-results">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-5 py-14 text-center shadow-sm sm:px-8">
            <p className="font-display text-3xl text-foreground">Proyek tidak ditemukan.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Coba kata kunci lain atau hapus filter untuk melihat seluruh proyek.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="portfolio-primary-button mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <X className="size-4" aria-hidden="true" />
              Hapus filter
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project, index) => {
              const dateRange = project.startDate
                ? project.endDate
                  ? `${formatPublicMonthYear(project.startDate, language)} — ${formatPublicMonthYear(project.endDate, language)}`
                  : formatPublicMonthYear(project.startDate, language)
                : null;
              const canOpenCaseStudy = project.caseStudyVisibility !== "private";
              const categoryLabel = project.projectCategory
                ? PROJECT_CATEGORY_LABELS[project.projectCategory]
                : null;

              return (
                <article
                  key={project.id}
                  className="project-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="project-visual relative aspect-[16/9] overflow-hidden bg-muted">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={t(project.cover.altText)}
                        fill
                        quality={82}
                        sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-contain transition-opacity duration-300 group-hover:opacity-95"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                        <Code2 className="size-9 text-primary/60" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-white backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {categoryLabel ? (
                        <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[0.65rem] font-semibold text-primary">
                          {categoryLabel}
                        </span>
                      ) : null}
                      {project.projectType ? (
                        <span className="text-[0.65rem] text-muted-foreground">{project.projectType}</span>
                      ) : null}
                    </div>

                    <h2 className="mt-3 line-clamp-2 font-display text-xl font-medium leading-snug tracking-[-0.025em] text-foreground">
                      {project.name}
                    </h2>
                    {project.organization || dateRange ? (
                      <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">
                        {[project.organization, dateRange].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                      {project.shortDescription}
                    </p>

                    {project.role ? (
                      <p className="mt-3 line-clamp-2 text-xs leading-5 text-muted-foreground">
                        <span className="font-semibold text-foreground">Peran:</span> {project.role}
                      </p>
                    ) : null}

                    {project.technologies.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((item) => (
                          <span key={item} className="rounded-md bg-secondary px-2 py-1 font-mono text-[0.6rem] text-secondary-foreground">
                            {item}
                          </span>
                        ))}
                        {project.technologies.length > 4 ? (
                          <span className="rounded-md bg-secondary px-2 py-1 font-mono text-[0.6rem] text-muted-foreground">
                            +{project.technologies.length - 4}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
                      {canOpenCaseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          title="Baca detail studi kasus proyek."
                          className="editorial-link text-xs"
                        >
                          Detail proyek
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.liveUrl ? (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                          Demo
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.repositoryUrl ? (
                        <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                          GitHub
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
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
