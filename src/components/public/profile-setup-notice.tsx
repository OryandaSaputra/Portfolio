"use client";

import { ArrowUpRight } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";

export function ProfileSetupNotice() {
  const { t } = usePublicI18n();

  return (
    <section id="home" className="editorial-container flex min-h-[70svh] items-center py-20">
      <div className="max-w-3xl">
        <p className="eyebrow text-primary">{t("Portofolio profesional")}</p>
        <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.9] font-medium tracking-[-0.06em] text-foreground">
          {t("Awal dari kehadiran digital yang bermakna.")}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {t(
            "Profil publik belum diatur. Lengkapi informasi profil melalui panel administrasi agar portofolio dapat ditampilkan.",
          )}
        </p>
        <a href="/admin" className="editorial-link mt-7">
          {t("Buka panel administrasi")} <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
