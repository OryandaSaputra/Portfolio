"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { PublicProjectSummary } from "@/features/public/projects/types";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import { normalizeProjectSearchValue } from "@/features/public/projects/utils";

type ProjectCatalogProps = { projects: PublicProjectSummary[] };

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  const { language, t } = usePublicI18n();
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("all");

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
      if (technology !== "all" && !project.technologies.includes(technology)) return false;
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
      <div className="grid gap-4 border-y border-border py-5 lg:grid-cols-[1fr_16rem_auto] lg:items-end">
        <div className="space-y-2">
          <label htmlFor="projectSearch" className="eyebrow text-muted-foreground">
            {t("Cari proyek")}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="projectSearch"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("Nama proyek, organisasi, atau teknologi...")}
              aria-describedby="project-search-help"
              className="h-11 w-full border-b border-input bg-transparent pr-3 pl-7 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 focus:border-primary focus-visible:ring-0"
            />
            <p id="project-search-help" className="mt-1 text-xs text-muted-foreground">
              {t("Masukkan kata kunci untuk menemukan proyek yang sesuai.")}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="projectTechnology" className="eyebrow text-muted-foreground">
            {t("Saring berdasarkan teknologi")}
          </label>
          <select
            id="projectTechnology"
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
            aria-describedby="project-filter-help"
            className="h-11 w-full border-b border-input bg-transparent px-1 text-sm text-foreground outline-none focus:border-primary focus-visible:ring-0"
          >
            <option value="all">{t("Semua teknologi")}</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <p id="project-filter-help" className="mt-1 text-xs text-muted-foreground">
            {t("Pilih teknologi untuk menyaring daftar proyek.")}
          </p>
        </div>
        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasActiveFilter}
          title={t("Hapus kata kunci dan pilihan saringan untuk menampilkan semua proyek.")}
          className="inline-flex h-11 items-center justify-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-35"
        >
          <X className="size-4" aria-hidden="true" /> {t("Hapus filter")}
        </button>
        <p className="text-xs text-muted-foreground lg:col-span-3" aria-live="polite">
          {t("Menampilkan")} <span className="font-semibold text-foreground">{filtered.length}</span> {t("dari")}{" "}
          <span className="font-semibold text-foreground">{projects.length}</span> {t("proyek yang dipublikasikan.")}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="border-b border-border py-16 text-center">
          <p className="font-display text-3xl text-foreground">{t("Proyek tidak ditemukan.")}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("Coba kata kunci lain atau hapus saringan untuk melihat seluruh proyek.")}
          </p>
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
                className={`project-card group min-w-0 ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-8" : ""}`}
              >
                <div className="project-visual aspect-[16/10] overflow-hidden rounded-xl border border-border">
                  {project.cover ? (
                    <Image
                      src={project.cover.url}
                      alt={t(project.cover.altText)}
                      fill
                      sizes={
                        index === 0
                          ? "(min-width: 768px) 66vw, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_20%,rgba(164,139,255,0.18),transparent_48%),linear-gradient(145deg,var(--muted),var(--card))]">
                      <Code2 className="size-10 text-primary/60" aria-hidden="true" />
                    </div>
                  )}
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-white backdrop-blur-sm">
                    {t("PROYEK")} / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="pt-5 md:pt-6">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-[0.68rem] text-muted-foreground">
                    {project.projectType ? <span>{t(project.projectType)}</span> : null}
                    {project.organization ? (
                      <>
                        <span>·</span>
                        <span>{project.organization}</span>
                      </>
                    ) : null}
                    {dateRange ? (
                      <>
                        <span>·</span>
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
                      <span className="font-semibold text-foreground">{t("Peran:")}</span> {t(project.role)}
                    </p>
                  ) : null}
                  {project.technologies.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                      {project.technologies.slice(0, 6).map((item) => (
                        <span key={item} className="font-mono text-[0.62rem] text-muted-foreground">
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
                          title={t("Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek.")}
                          className="editorial-link"
                        >
                          {t("Lihat detail proyek")} <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t("Pelajari proses dan kontribusi pada proyek ini.")}
                        </p>
                      </div>
                    ) : null}
                    {project.liveUrl ? (
                      <div>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={t("Buka hasil proyek secara langsung pada tab baru.")}
                          className="editorial-link"
                        >
                          {t("Kunjungi situs proyek")}{" "}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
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
                          title={t("Buka repositori untuk melihat kode sumber proyek.")}
                          className="editorial-link"
                        >
                          {t("Lihat kode sumber")} <ArrowUpRight className="size-4" aria-hidden="true" />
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
  );
}
