"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";

export function ProjectCatalogIntro() {
  const { t } = usePublicI18n();

  return (
    <section className="editorial-section !min-h-0 !py-12 sm:!py-16">
      <div className="editorial-container">
        <Link href="/#projects" className="editorial-link min-h-9">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Kembali ke halaman utama")}
        </Link>
        <p className="eyebrow mt-8 text-primary">{t("01 / Katalog Proyek")}</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92] font-medium tracking-[-0.055em] text-foreground">
          {t("Kumpulan karya dan proyek.")}
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {t("Telusuri proyek berdasarkan teknologi, organisasi, peran, atau konteks pengerjaannya. Setiap proyek memuat gambaran mengenai proses dan kontribusi di balik hasilnya.")}
        </p>
      </div>
    </section>
  );
}

export function EmptyProjectCatalog() {
  const { t } = usePublicI18n();
  return (
    <div className="border-y border-border py-14 text-center">
      <p className="text-lg font-semibold text-foreground">{t("Belum ada proyek yang dipublikasikan.")}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("Proyek akan ditampilkan di halaman ini setelah siap dipublikasikan.")}
      </p>
    </div>
  );
}
