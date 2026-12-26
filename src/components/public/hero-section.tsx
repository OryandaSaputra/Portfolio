"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { normalizeSocialLabel } from "@/features/public/home/formatters";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import { getInitials } from "@/features/public/home/utils";
import {
  DEFAULT_HERO_PROOF_HIGHLIGHTS,
  DEFAULT_LANDING_PAGE_CONTENT,
  type LandingPageContent,
} from "@/features/public/site/landing-content";
import { trackPortfolioEvent } from "@/lib/analytics";
import { getMailtoHref } from "@/lib/contact-links";

type HeroSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["hero"];
};

export function HeroSection({ profile, socialLinks, content }: HeroSectionProps) {
  const { t } = usePublicI18n();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const primaryHref = content.primaryCtaHref;
  const primaryLabel = t(content.primaryCtaLabel);
  const primaryDescription = t(content.primaryCtaDescription);
  const headline = t(content.headline);
  const intro = t(
    content.introduction ||
      profile.shortIntroduction ||
      profile.careerFocus ||
      profile.professionalTitle,
  );
  const availabilityActive = content.availabilityActive ?? true;
  const availabilityBadge =
    content.availabilityBadge?.trim() || DEFAULT_LANDING_PAGE_CONTENT.hero.availabilityBadge || "";
  const proofHighlights =
    content.proofHighlights && content.proofHighlights.length > 0
      ? content.proofHighlights
      : DEFAULT_HERO_PROOF_HIGHLIGHTS;

  async function handleCopyEmail() {
    if (!profile.email.trim()) return;

    try {
      await navigator.clipboard.writeText(profile.email.trim());
      setCopiedEmail(true);
      trackPortfolioEvent("hero_copy_email");

      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      window.location.href = getMailtoHref(profile.email);
    }
  }

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section relative isolate">
      <div className="hero-layout editorial-container">
        <div className="hero-copy">
          {availabilityActive && availabilityBadge ? (
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-wide text-emerald-700 dark:text-emerald-300">
              <span className="relative flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t(availabilityBadge)}</span>
            </div>
          ) : null}

          <div className="hero-meta eyebrow">
            <span>{t(profile.heroTagline ?? "Portofolio Profesional")}</span>
            {profile.location ? <span className="hero-location">/ {profile.location}</span> : null}
          </div>

          <h1 id="hero-heading" className="hero-name">
            {profile.fullName}
            <span>.</span>
          </h1>

          <h2 className="hero-professional-title">{t(profile.professionalTitle)}</h2>

          <p className="hero-tagline">{headline}</p>

          <p className="hero-intro">{intro}</p>

          <div className="hero-actions">
            <a
              href={primaryHref}
              title={primaryDescription}
              aria-label={`${primaryLabel}. ${primaryDescription}`}
              className="portfolio-primary-button hero-action-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {primaryLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            {profile.cvUrl ? (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPortfolioEvent("cv_download", { source: "hero" })}
                title={t(content.cvCtaDescription)}
                aria-label={`${t(content.cvCtaLabel)} (buka di tab baru)`}
                className="hero-action-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <Download className="size-4" aria-hidden="true" />
                {t(content.cvCtaLabel)}
              </a>
            ) : null}

            <a
              href="#contact"
              title={t("Buka formulir kontak atau salin email.")}
              aria-label={t("Menuju bagian kontak untuk mengirim pesan")}
              className="hero-action-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <Mail className="size-4" aria-hidden="true" />
              {t("Hubungi Saya")}
            </a>
          </div>

          <div className="hero-social-row">
            {profile.email ? (
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={t("Salin alamat email")}
                className="hero-social-link cursor-pointer rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {copiedEmail ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
                    {t("Email Tersalin")}
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    {profile.email}
                  </>
                )}
              </button>
            ) : null}

            {socialLinks.slice(0, 4).map((link) => {
              const label = normalizeSocialLabel(link.label, link.platform);

              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackPortfolioEvent("social_link_click", {
                      platform: label,
                      source: "hero",
                    })
                  }
                  aria-label={`${label} (buka di tab baru)`}
                  className="hero-social-link rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-orbit hero-portrait-orbit-one" aria-hidden="true" />
          <div className="hero-portrait-orbit hero-portrait-orbit-two" aria-hidden="true" />
          <div className="hero-portrait-frame">
            {profile.profileImageUrl ? (
              <Image
                src={profile.profileImageUrl}
                alt={`${t("Foto profil")} ${profile.fullName}`}
                fill
                priority
                sizes="(min-width: 1280px) 440px, (min-width: 768px) 38vw, 82vw"
                className="hero-portrait-image"
              />
            ) : (
              <div className="hero-portrait-placeholder">
                <span>{getInitials(profile.fullName)}</span>
              </div>
            )}
          </div>
          <div className="hero-focus-card">
            <span className="hero-focus-dot" aria-hidden="true" />
            <div>
              <p>{t(profile.professionalTitle)}</p>
              <span>{t(profile.careerFocus ?? "Pengembangan Web & Rekayasa Perangkat Lunak")}</span>
            </div>
          </div>
        </div>
      </div>

      {proofHighlights.length > 0 ? (
        <div className="editorial-container mt-10 sm:mt-12">
          <div className="grid gap-3 md:grid-cols-3">
            {proofHighlights.map((item) => (
              <div
                key={`${item.eyebrow}-${item.title}`}
                className="rounded-2xl border border-border bg-card/85 p-4 transition-colors hover:border-primary/40 sm:p-5"
              >
                <p className="eyebrow text-[0.65rem] text-primary">{t(item.eyebrow)}</p>
                <p className="mt-1.5 font-display text-lg font-medium text-foreground">
                  {t(item.title)}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{t(item.detail)}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
