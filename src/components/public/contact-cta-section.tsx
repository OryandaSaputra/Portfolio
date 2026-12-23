"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { normalizeSocialLabel } from "@/features/public/home/formatters";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { getEmailComposeHref } from "@/lib/contact-links";

type ContactCtaSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["contact"];
};

export function ContactCtaSection({ profile, socialLinks, content }: ContactCtaSectionProps) {
  const { t } = usePublicI18n();
  const emailHref = getEmailComposeHref(profile.email);
  const buttonLabel = content.buttonLabel?.trim() ? t(content.buttonLabel) : t("Hubungi Saya");

  return (
    <section id="contact" className="contact-section editorial-section">
      <div className="editorial-container">
        <div className="ambient-contact">
          <div className="contact-copy">
            <p className="eyebrow">{t(content.eyebrow)}</p>
            <h2>{t(content.title)}</h2>
          </div>
          <div className="contact-details">
            <p>{t(content.description)}</p>
            <div className="contact-actions">
              <div className="contact-button-wrap">
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {buttonLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                {content.buttonDescription ? (
                  <span className="contact-button-description">{t(content.buttonDescription)}</span>
                ) : null}
              </div>
              <div className="contact-social-group">
                <p className="contact-social-label">{t(content.socialLabel)}</p>
                <div className="contact-socials">
                  {socialLinks.map((link) => {
                    const label = normalizeSocialLabel(link.label, link.platform);

                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (buka di tab baru)`}
                        className="rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                      >
                        {label}
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    );
                  })}
                  {profile.location ? (
                    <span>
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {profile.location}
                    </span>
                  ) : null}
                  {profile.phone ? (
                    <a
                      href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                      className="rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      <Phone className="size-3.5" aria-hidden="true" />
                      {profile.phone}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          <span className="contact-decoration contact-decoration-one" aria-hidden="true" />
          <span className="contact-decoration contact-decoration-two" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
