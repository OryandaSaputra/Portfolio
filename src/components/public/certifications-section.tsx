import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import type { PublicCertification } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { formatCertificationDate } from "@/features/public/home/utils";

type CertificationsSectionProps = {
  certifications: PublicCertification[];
  content: LandingPageContent["certifications"];
};

function translateCertificationStatus(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (["active", "valid", "verified"].includes(normalized)) return "Aktif";
  if (["expired", "invalid"].includes(normalized)) return "Kedaluwarsa";
  if (["in progress", "in_progress", "pending"].includes(normalized)) return "Dalam proses";
  return status;
}

export function CertificationsSection({ certifications, content }: CertificationsSectionProps) {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="editorial-section">
      <div className="editorial-container">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:gap-20">
          <SectionHeading eyebrow={content.eyebrow} index={content.index} title={content.title} />
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">{content.description}</p>
        </div>
        <div className="mt-10 border-t border-border">
          {certifications.map((certification, index) => {
            const issueDate = formatCertificationDate(certification.issueDate);
            const expirationDate = formatCertificationDate(certification.expirationDate);
            return (
              <article
                key={certification.id}
                className="grid gap-4 border-b border-border py-6 sm:grid-cols-[4.5rem_1fr_auto] sm:items-center sm:gap-7 sm:py-7"
              >
                <div className="flex size-12 items-center justify-center rounded-full border border-border bg-card text-primary">
                  <Award className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">{certification.issuer}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    {certification.name}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {issueDate ? `Diterbitkan ${issueDate}` : "Tanggal terbit tidak dicantumkan"}
                    {expirationDate ? ` · Berakhir ${expirationDate}` : ""}
                    {certification.status
                      ? ` · ${translateCertificationStatus(certification.status)}`
                      : ""}
                  </p>
                  {certification.credentialId ? (
                    <p className="mt-1 text-[0.68rem] break-all text-muted-foreground">
                      ID Sertifikat: {certification.credentialId}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center gap-3">
                  {certification.certificateImageUrl ? (
                    <a
                      href={certification.certificateImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Buka gambar sertifikat ${certification.name} dalam ukuran penuh.`}
                      aria-label={`Lihat gambar sertifikat ${certification.name}`}
                      className="relative hidden size-14 overflow-hidden rounded-lg border border-border bg-muted sm:block"
                    >
                      <Image
                        src={certification.certificateImageUrl}
                        alt={`Pratinjau sertifikat ${certification.name}`}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </a>
                  ) : null}
                  {certification.credentialUrl ? (
                    <div>
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Buka halaman resmi penerbit untuk memeriksa keabsahan sertifikat."
                        aria-label={`Verifikasi sertifikat ${certification.name} pada situs penerbit`}
                        className="editorial-link"
                      >
                        Verifikasi sertifikat <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                      <p className="mt-1 max-w-48 text-xs leading-5 text-muted-foreground">
                        Periksa keaslian sertifikat pada situs penerbit.
                      </p>
                    </div>
                  ) : null}
                </div>
                <span className="sr-only">Sertifikat nomor {index + 1}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
