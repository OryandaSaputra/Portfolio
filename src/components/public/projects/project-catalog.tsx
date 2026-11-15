"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import type { PublicProjectSummary } from "@/features/public/projects/types";
import { normalizeProjectSearchValue } from "@/features/public/projects/utils";

type ProjectCatalogProps = { projects: PublicProjectSummary[] };

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  const { language, t } = usePublicI18n();
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("all");

  const technologies = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.technologies))).sort(
        (a, b) => a.localeCompare(b),
      ),
    [projects],
  );

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeProjectSearchValue(query);

    return projects.filter((project) => {
      if (technology !== "all" && !project.technologies.includes(technology)) {
        return false;
      }

      if (!normalizedQuery) return true;

      const haystack = normalizeProjectSearchValue(
        [
          project.name,
          t(project.name),
          project.projectType ?? "",
          t(project.projectType),
          project.organization ?? "",
          project.shortDescription,
          t(project.shortDescription),
          project.role ?? "",
          t(project.role),
          ...project.technologies,
        ].join(" "),
      );

      return haystack.includes(normalizedQuery);
    });
  }, [projects, query, technology, t]);

  const hasActiveFilter = query.trim().length > 0 || technology !== "all";

  const clearFilters = () => {
    setQuery("");
    setTechnology("all");
  };

  return (
    <div className="space-y-9">
      {/* Search and filter panel */}
      <section
        aria-label={t("Cari proyek")}
        className="rounded-2xl border border-border bg-secondary p-5 shadow-[0_14px_36px_rgba(29,27,24,0.07)] sm:p-6 lg:p-7 dark:shadow-[0_14px_36px_rgba(0,0,0,0.24)]"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.42fr)_auto] lg:items-end">
          {/* Search field */}
          <div className="min-w-0 space-y-2.5">
            <label
              htmlFor="projectSearch"
              className="eyebrow block text-primary"
            >
              {t("Cari proyek")}
            </label>

            <div className="group flex h-13 items-center gap-3 rounded-xl border-2 border-input bg-card px-4 transition duration-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Search
                className="size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <input
                id="projectSearch"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t(
                  "Nama proyek, organisasi, atau teknologi...",
                )}
                aria-describedby="project-search-help"
                className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground/85 focus:outline-none focus:ring-0"
              />
            </div>

            <p
              id="project-search-help"
              className="text-xs leading-relaxed text-muted-foreground"
            >
              {t("Masukkan kata kunci untuk menemukan proyek yang sesuai.")}
            </p>
          </div>

          {/* Technology filter */}
          <div className="min-w-0 space-y-2.5">
            <label
              htmlFor="projectTechnology"
              className="eyebrow flex items-center gap-2 text-primary"
            >
              <SlidersHorizontal
                className="size-4"
                aria-hidden="true"
              />
              {t("Saring berdasarkan teknologi")}
            </label>

            <div className="relative flex h-13 items-center rounded-xl border-2 border-input bg-card transition duration-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Code2
                className="pointer-events-none absolute left-4 size-5 text-primary"
                aria-hidden="true"
              />
              <select
                id="projectTechnology"
                value={technology}
                onChange={(event) => setTechnology(event.target.value)}
                aria-describedby="project-filter-help"
                className="h-full w-full cursor-pointer appearance-none rounded-xl border-0 bg-transparent py-0 pr-11 pl-12 text-sm font-semibold text-foreground outline-none focus:outline-none focus:ring-0"
              >
                <option value="all">{t("Semua teknologi")}</option>
                {technologies.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 size-4 text-foreground"
                aria-hidden="true"
              />
            </div>

            <p
              id="project-filter-help"
              className="text-xs leading-relaxed text-muted-foreground"
            >
              {t("Pilih teknologi untuk menyaring daftar proyek.")}
            </p>
          </div>

          {/* Clear filters */}
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilter}
            title={t(
              "Hapus kata kunci dan pilihan saringan untuk menampilkan semua proyek.",
            )}
            className={`inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition duration-200 lg:w-auto ${hasActiveFilter
                ? "border-foreground bg-foreground text-background shadow-sm hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                : "border-input bg-card text-secondary-foreground"
              } disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:border-input disabled:hover:bg-card disabled:hover:text-secondary-foreground`}
          >
            <X className="size-4" aria-hidden="true" />
            {t("Hapus filter")}
          </button>
        </div>

        {/* Result count */}
        <div className="mt-5 flex flex-col gap-3 border-t border-border/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-card px-3.5 py-2 text-xs text-foreground"
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              className="size-2 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            {t("Menampilkan")} {" "}
            <span className="font-bold tabular-nums">{filtered.length}</span>{" "}
            {t("dari")} {" "}
            <span className="font-bold tabular-nums">{projects.length}</span>{" "}
            {t("proyek yang dipublikasikan.")}
          </p>
        </div>
      </section>

      {/* Project results */}
      <div id="project-results">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-5 py-16 text-center shadow-sm sm:px-8">
            <p className="font-display text-3xl text-foreground">
              {t("Proyek tidak ditemukan.")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t(
                "Coba kata kunci lain atau hapus saringan untuk melihat seluruh proyek.",
              )}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="portfolio-primary-button mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <X className="size-4" aria-hidden="true" />
              {t("Hapus filter")}
            </button>
          </div>
        ) : (
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
            {filtered.map((project, index) => {
              const dateRange =
                project.startDate && project.endDate
                  ? `${formatPublicMonthYear(project.startDate, language)} — ${formatPublicMonthYear(project.endDate, language)}`
                  : project.startDate
                    ? formatPublicMonthYear(project.startDate, language)
                    : null;

              const canOpenCaseStudy = project.caseStudyVisibility !== "private";

              return (
                <article
                  key={project.id}
                  className={`project-card group min-w-0 ${index === 0
                      ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-8"
                      : ""
                    }`}
                >
                  <div className="project-visual aspect-video overflow-hidden rounded-xl border border-border bg-muted">
                    {project.cover ? (
                      <Image
                        src={project.cover.url}
                        alt={t(project.cover.altText)}
                        fill
                        quality={85}
                        sizes={
                          index === 0
                            ? "(min-width: 768px) 66vw, 100vw"
                            : "(min-width: 768px) 50vw, 100vw"
                        }
                        className="object-contain transition-opacity duration-300 group-hover:opacity-95"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                        <Code2
                          className="size-10 text-primary/60"
                          aria-hidden="true"
                        />
                      </div>
                    )}
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
                      {t("PROYEK")} / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="pt-5 md:pt-6">
                    <div className="flex flex-wrap gap-x-2 gap-y-1 text-[0.68rem] text-muted-foreground">
                      {project.projectType ? (
                        <span>{t(project.projectType)}</span>
                      ) : null}
                      {project.organization ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.organization}</span>
                        </>
                      ) : null}
                      {dateRange ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{dateRange}</span>
                        </>
                      ) : null}
                    </div>

                    <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-[-0.035em] text-foreground sm:text-4xl">
                      {t(project.name)}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {t(project.shortDescription)}
                    </p>

                    {project.role ? (
                      <p className="mt-4 text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {t("Peran:")}
                        </span>{" "}
                        {t(project.role)}
                      </p>
                    ) : null}

                    {project.technologies.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                        {project.technologies.slice(0, 6).map((item) => (
                          <span
                            key={item}
                            className="font-mono text-[0.62rem] text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-6 flex flex-wrap gap-5">
                      {canOpenCaseStudy ? (
                        <div>
                          <Link
                            href={`/projects/${project.slug}`}
                            title={t(
                              "Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek.",
                            )}
                            className="editorial-link"
                          >
                            {t("Lihat detail proyek")} {" "}
                            <ArrowUpRight
                              className="size-4"
                              aria-hidden="true"
                            />
                          </Link>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {t(
                              "Pelajari proses dan kontribusi pada proyek ini.",
                            )}
                          </p>
                        </div>
                      ) : null}

                      {project.liveUrl ? (
                        <div>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={t(
                              "Buka hasil proyek secara langsung pada tab baru.",
                            )}
                            className="editorial-link"
                          >
                            {t("Kunjungi situs proyek")} {" "}
                            <ArrowUpRight
                              className="size-4"
                              aria-hidden="true"
                            />
                          </a>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {t("Lihat hasil proyek secara langsung.")}
                          </p>
                        </div>
                      ) : null}

                      {project.repositoryUrl ? (
                        <div>
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={t(
                              "Buka repositori untuk melihat kode sumber proyek.",
                            )}
                            className="editorial-link"
                          >
                            {t("Lihat kode sumber")} {" "}
                            <ArrowUpRight
                              className="size-4"
                              aria-hidden="true"
                            />
                          </a>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {t("Telusuri kode dan implementasinya.")}
                          </p>
                        </div>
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