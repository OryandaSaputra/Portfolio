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
  const { t } = usePublicI18n();
  const normalizedBrandName = siteName.trim().replace(/\.$/, "");
  const brandName =
    !normalizedBrandName || normalizedBrandName.includes("...") || normalizedBrandName.endsWith("…")
      ? "Oryanda Saputra"
      : normalizedBrandName;

  return (
    <footer className="public-footer">
      <div className="editorial-container public-footer-inner">
        <div>
          <a href={backToTopHref} className="public-footer-brand">
            {brandName}
            <span>.</span>
          </a>
          {siteTagline ? <p className="public-footer-tagline">{t(siteTagline)}</p> : null}
        </div>
        <div className="public-footer-meta">
          <div className="public-footer-socials">
            {socialLinks.slice(0, 5).map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p>
            © {new Date().getFullYear()} {brandName}. {t("Seluruh hak dilindungi.")}
          </p>
          <a
            href={backToTopHref}
            className="back-to-top"
            aria-label={t("Kembali ke bagian atas")}
            title={t("Kembali ke bagian atas")}
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
