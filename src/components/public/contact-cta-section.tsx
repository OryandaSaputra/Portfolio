"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { getEmailComposeHref } from "@/lib/contact-links";

type ContactCtaSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["contact"];
};

export function ContactCtaSection({
  profile,
  socialLinks,
  content,
}: ContactCtaSectionProps) {
  const { language, t } = usePublicI18n();
  const emailHref = getEmailComposeHref(profile.email);

  // CMS content can contain an empty string. Always provide a visible CTA label.
  const cmsButtonLabel = content.buttonLabel?.trim();
  const translatedCmsLabel = cmsButtonLabel ? t(cmsButtonLabel).trim() : "";
  const fallbackButtonLabel =
    language === "en" ? "Send an Email" : "Kirim Email";
  const buttonLabel = translatedCmsLabel || fallbackButtonLabel;

  return (
    <section
      id="contact"
      className="contact-section editorial-section !border-b-0 !py-8 sm:!py-10"
    >
      <div className="ambient-contact relative mx-auto flex min-h-[min(76svh,42rem)] w-full max-w-7xl items-center overflow-hidden rounded-[1.4rem] px-6 py-10 text-[#f5f1e9] sm:px-10 sm:py-12 lg:px-16 lg:py-14">
        <div
          className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 -right-8 size-56 rounded-full border border-violet-300/15"
          aria-hidden="true"
        />

        <div className="relative grid w-full gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#d9ccff]">{t(content.eyebrow)}</p>

            <h2 className="mt-4 font-display text-[clamp(2.8rem,5.7vw,5rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              {t(content.title)}
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
              {t(content.description)}
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                title={t("Buka Gmail untuk menulis email.")}
                aria-label={t("Kirim email untuk menghubungi saya")}
                className="inline-flex min-h-9 items-center gap-2 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              {profile.phone ? (
                <a
                  href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                  title={t("Hubungi melalui telepon.")}
                  className="inline-flex min-h-9 items-center gap-2 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              ) : null}

              {profile.location ? (
                <span className="inline-flex min-h-9 items-center gap-2">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
              ) : null}
            </div>
          </div>

          <div className="w-fit">
            <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
              title={t("Buka Gmail untuk menulis email.")}
              aria-label={buttonLabel}
              className="inline-flex min-h-12 min-w-[10rem] w-fit items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f4f0e8] px-6 py-3 text-sm font-semibold !text-[#1d1b18] shadow-sm transition-[transform,background-color,box-shadow] hover:-translate-y-1 hover:bg-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171720] focus-visible:outline-none"
              style={{ color: "#1d1b18" }}
            >
              <span
                className="relative z-10 inline-block whitespace-nowrap leading-none"
                style={{ color: "#1d1b18" }}
              >
                {buttonLabel}
              </span>
              <ArrowUpRight
                className="relative z-10 size-4 shrink-0"
                aria-hidden="true"
                style={{ color: "#1d1b18" }}
              />
            </a>

            <p className="mt-3 max-w-56 text-xs leading-5 text-white/80">
              {t(content.buttonDescription)}
            </p>
          </div>
        </div>

        {socialLinks.length > 0 ? (
          <div className="absolute inset-x-6 bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 py-5 sm:inset-x-10 lg:inset-x-16">
            <p className="eyebrow text-white/70">{t(content.socialLabel)}</p>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t("Buka profil LinkedIn pada tab baru.")}
                  className="inline-flex min-h-8 items-center gap-1 text-xs text-white/85 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="size-3 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}