"use client";

import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicCertification } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { formatPublicMonthYear } from "@/features/public/i18n/translations";

type CertificationsSectionProps = {
  certifications: PublicCertification[];
  content: LandingPageContent["certifications"];
};


function getCertificationStatus(status: string, language: "id" | "en", t: (value: string) => string) {
  const normalized = status.trim().toLowerCase();

  if (["active", "valid", "verified"].includes(normalized)) {
    return language === "en" ? "Active" : "Aktif";
  }

  if (["expired", "invalid"].includes(normalized)) {
    return language === "en" ? "Expired" : "Kedaluwarsa";
  }

  if (["in progress", "in_progress", "pending"].includes(normalized)) {
    return language === "en" ? "In progress" : "Dalam proses";
  }

  return t(status);
}

export function CertificationsSection({ certifications, content }: CertificationsSectionProps) {
  const { language, t } = usePublicI18n();
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="editorial-section">
      <div className="editorial-container">
        <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={t(content.eyebrow)} index={t(content.index)} title={t(content.title)} />
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">{t(content.description)}</p>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {certifications.map((certification, index) => {
            const issueDate = certification.issueDate
              ? formatPublicMonthYear(certification.issueDate, language)
              : null;
            const expirationDate = certification.expirationDate
              ? formatPublicMonthYear(certification.expirationDate, language)
              : null;

            return (
              <article
                key={certification.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-card)] sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary">
                    <Award className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="eyebrow text-muted-foreground">{certification.issuer}</p>
                    <h3 className="mt-2 font-display text-xl font-medium text-foreground sm:text-2xl">
                      {t(certification.name)}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {issueDate
                        ? `${t("Diterbitkan")} ${issueDate}`
                        : t("Tanggal terbit tidak dicantumkan")}
                      {expirationDate ? ` · ${t("Berakhir")} ${expirationDate}` : ""}
                      {certification.status ? ` · ${getCertificationStatus(certification.status, language, t)}` : ""}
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
                      title={t("Buka gambar sertifikat {name} dalam ukuran penuh.").replace("{name}", certification.name)}
                      aria-label={t("Lihat gambar sertifikat {name}").replace("{name}", certification.name)}
                      className="relative size-12 overflow-hidden rounded-lg border border-border bg-muted transition-transform hover:scale-105"
                    >
                      <Image
                        src={certification.certificateImageUrl}
                        alt={`${t("Pratinjau sertifikat")} ${t(certification.name)}`}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </a>
                  ) : null}
                  {certification.credentialUrl ? (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t("Buka halaman resmi penerbit untuk memeriksa keabsahan sertifikat.")}
                      aria-label={t("Verifikasi sertifikat {name} pada situs penerbit").replace("{name}", certification.name)}
                      className="editorial-link"
                    >
                      {t("Verifikasi sertifikat")} <ArrowUpRight className="size-4" aria-hidden="true" />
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
    </section>
  );
}
