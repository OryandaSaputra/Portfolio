"use client";

import { ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { SectionHeading } from "@/components/public/section-heading";
import {
  CREDENTIAL_CATEGORIES,
  CREDENTIAL_CATEGORY_LABELS,
  type CredentialCategory,
} from "@/features/certifications/categories";
import type { PublicCertification } from "@/features/public/home/types";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type CertificationsSectionProps = {
  certifications: PublicCertification[];
  content: LandingPageContent["certifications"];
};

type CredentialFilter = "semua" | CredentialCategory;

function getCertificationStatus(status: string, t: (value: string) => string) {
  const normalized = status.trim().toLowerCase();

  if (["active", "valid", "verified"].includes(normalized)) return "Aktif";
  if (["expired", "invalid"].includes(normalized)) return "Kedaluwarsa";
  if (["in progress", "in_progress", "pending"].includes(normalized)) return "Dalam proses";

  return t(status);
}

export function CertificationsSection({ certifications, content }: CertificationsSectionProps) {
  const { language, t } = usePublicI18n();
  const [activeCategory, setActiveCategory] = useState<CredentialFilter>("semua");

  const nonEmptyCategories = useMemo(
    () =>
      CREDENTIAL_CATEGORIES.map((category) => ({
        value: category,
        label: CREDENTIAL_CATEGORY_LABELS[category],
        count: certifications.filter((item) => item.category === category).length,
      })).filter((entry) => entry.count > 0),
    [certifications],
  );

  const showFilterBar = nonEmptyCategories.length > 1;
  const effectiveCategory: CredentialFilter =
    activeCategory === "semua" || nonEmptyCategories.some((item) => item.value === activeCategory)
      ? activeCategory
      : "semua";

  const filteredCertifications = useMemo(
    () =>
      effectiveCategory === "semua"
        ? certifications
        : certifications.filter((item) => item.category === effectiveCategory),
    [effectiveCategory, certifications],
  );

  if (certifications.length === 0) return null;

  const filters: Array<{ value: CredentialFilter; label: string; count: number }> = [
    { value: "semua", label: "Semua", count: certifications.length },
    ...nonEmptyCategories,
  ];

  const activeFilterLabel =
    effectiveCategory === "semua" ? "Semua" : CREDENTIAL_CATEGORY_LABELS[effectiveCategory];

  return (
    <section id="certifications" className="editorial-section !block w-full">
      <div className="editorial-container !block w-full">
        <div className="flex w-full flex-col gap-7">
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="min-w-0 lg:max-w-md">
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

          {showFilterBar ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter kategori dokumen"
            >
              {filters.map((filter) => {
                const isActive = effectiveCategory === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveCategory(filter.value)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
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
          ) : null}

          <p className="sr-only" aria-live="polite">
            Menampilkan {filteredCertifications.length} dokumen untuk kategori {activeFilterLabel}.
          </p>

          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {filteredCertifications.map((certification, index) => {
              const issueDate = certification.issueDate
                ? formatPublicMonthYear(certification.issueDate, language)
                : null;
              const expirationDate = certification.expirationDate
                ? formatPublicMonthYear(certification.expirationDate, language)
                : null;

              return (
                <article
                  key={certification.id}
                  className="flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-card)] sm:p-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary">
                      <Award className="size-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[0.65rem] font-semibold text-primary">
                          {CREDENTIAL_CATEGORY_LABELS[certification.category]}
                        </span>
                        {certification.status ? (
                          <span className="text-[0.68rem] text-muted-foreground">
                            {getCertificationStatus(certification.status, t)}
                          </span>
                        ) : null}
                      </div>
                      <p className="eyebrow mt-2 break-words text-muted-foreground">
                        {certification.issuer}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl leading-snug font-medium break-words text-foreground sm:text-2xl">
                        {t(certification.name)}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        {issueDate
                          ? `${t("Diterbitkan")} ${issueDate}`
                          : t("Tanggal terbit tidak dicantumkan")}
                        {expirationDate ? ` · ${t("Berakhir")} ${expirationDate}` : ""}
                      </p>
                      {certification.credentialId ? (
                        <p className="mt-1 text-[0.68rem] break-all text-muted-foreground">
                          {t("ID Sertifikat:")} {certification.credentialId}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
                    {certification.certificateImageUrl ? (
                      <a
                        href={certification.certificateImageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={t("Buka gambar sertifikat {name} dalam ukuran penuh.").replace(
                          "{name}",
                          certification.name,
                        )}
                        aria-label={t("Lihat gambar sertifikat {name}").replace(
                          "{name}",
                          certification.name,
                        )}
                        className="relative size-11 overflow-hidden rounded-lg border border-border bg-muted transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                      >
                        <Image
                          src={certification.certificateImageUrl}
                          alt={`${t("Pratinjau sertifikat")} ${t(certification.name)}`}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </a>
                    ) : null}
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={t(
                          "Buka halaman resmi penerbit untuk memeriksa keabsahan sertifikat.",
                        )}
                        aria-label={t("Verifikasi sertifikat {name} pada situs penerbit").replace(
                          "{name}",
                          certification.name,
                        )}
                        className="editorial-link rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                      >
                        {t("Verifikasi dokumen")}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <span className="ml-auto font-mono text-[0.62rem] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
