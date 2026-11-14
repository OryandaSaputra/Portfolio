"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicSocialLink } from "@/features/public/home/types";

type PublicFooterProps = {
  siteName: string;
  siteTagline: string | null;
  socialLinks: PublicSocialLink[];
  backToTopHref?: string;
};

export function PublicFooter({
  siteName,
  siteTagline,
  socialLinks,
  backToTopHref = "#home",
}: PublicFooterProps) {
  const { t, language } = usePublicI18n();
  const normalizedBrandName = siteName.trim().replace(/\.$/, "");
  const brandName =
    !normalizedBrandName || normalizedBrandName.includes("...") || normalizedBrandName.endsWith("…")
      ? "Oryanda Saputra"
      : normalizedBrandName;

  return (
    <footer className="border-t border-border">
      <div className="editorial-container flex flex-col gap-5 py-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a
            href={backToTopHref}
            className="font-display text-2xl font-semibold tracking-[-0.04em] text-foreground transition-colors hover:text-primary"
          >
            {brandName}
            <span className="text-primary">.</span>
          </a>
          {siteTagline ? (
            <p className="mt-2 max-w-lg text-xs leading-6 text-muted-foreground">{t(siteTagline)}</p>
          ) : null}
          <p className="mt-3 font-mono text-[0.62rem] tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} {brandName}. {t("SELURUH HAK DILINDUNGI.")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {socialLinks.slice(0, 5).map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={t("Buka profil LinkedIn pada tab baru.")}
              className="inline-flex min-h-8 items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ))}
          <a
            href={backToTopHref}
            aria-label={language === "en" ? "Back to top" : "Kembali ke bagian atas"}
            title={language === "en" ? "Back to top" : "Kembali ke bagian atas"}
            className="ml-1 inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
