"use client";

import Image from "next/image";
import { ArrowUpRight, Download, Mail } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { normalizeSocialLabel } from "@/features/public/home/formatters";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import { getInitials } from "@/features/public/home/utils";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { getEmailComposeHref } from "@/lib/contact-links";

type HeroSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["hero"];
};

export function HeroSection({ profile, socialLinks, content }: HeroSectionProps) {
  const { t } = usePublicI18n();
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
  const emailHref = getEmailComposeHref(profile.email);

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section relative isolate">
      <div className="hero-layout editorial-container">
        <div className="hero-copy">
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
            <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
              title={t("Buka Gmail untuk menulis email.")}
              aria-label={t("Kirim email untuk menghubungi saya")}
              className="hero-action-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <Mail className="size-4" aria-hidden="true" />
              {t("Hubungi Saya")}
            </a>
          </div>

          {profile.cvUrl || socialLinks.length > 0 ? (
            <div className="hero-social-row">
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {t(content.cvCtaLabel)}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ) : null}
              {socialLinks.slice(0, 3).map((link) => {
                const label = normalizeSocialLabel(link.label, link.platform);

                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (buka di tab baru)`}
                    className="hero-social-link rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {label}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          ) : null}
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
    </section>
  );
}
