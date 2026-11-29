"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";

import styles from "./project-catalog.module.css";

export function ProjectCatalogIntro() {
  const { t } = usePublicI18n();

  return (
    <section className={styles.introSection}>
      <div className={styles.introInner}>
        <Link href="/#projects" className="editorial-link min-h-9">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Kembali ke halaman utama")}
        </Link>
        <p className={`eyebrow text-primary ${styles.introEyebrow}`}>
          {t("01 / Katalog Proyek")}
        </p>
        <h1 className={styles.introTitle}>{t("Kumpulan karya dan proyek.")}</h1>
        <p className={styles.introDescription}>
          {t(
            "Telusuri proyek berdasarkan teknologi, organisasi, peran, atau konteks pengerjaannya. Setiap proyek memuat gambaran mengenai proses dan kontribusi di balik hasilnya.",
          )}
        </p>
      </div>
    </section>
  );
}

export function EmptyProjectCatalog() {
  const { t } = usePublicI18n();

  return (
    <div className={styles.emptyCatalog}>
      <p className={styles.emptyCatalogTitle}>
        {t("Belum ada proyek yang dipublikasikan.")}
      </p>
      <p className={styles.emptyCatalogDescription}>
        {t("Proyek akan ditampilkan di halaman ini setelah siap dipublikasikan.")}
      </p>
    </div>
  );
}