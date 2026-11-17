"use client";

import Image from "next/image";
import { ArrowUpRight, Download, MapPin } from "lucide-react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { getInitials } from "@/features/public/home/utils";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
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
  const intro = t(
    content.introduction ||
      profile.shortIntroduction ||
      profile.careerFocus ||
      profile.professionalTitle,
  );

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section relative isolate overflow-hidden">
      <div className="hero-layout editorial-container grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
        <div className="hero-copy relative z-10 order-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow inline-flex items-center gap-2 text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {t(profile.heroTagline ?? "Portofolio Profesional")}
            </span>
            {profile.location ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            ) : null}
          </div>

          <p className="eyebrow mt-5 text-muted-foreground sm:mt-6">
            {t(profile.professionalTitle)}
          </p>
          <h1
            id="hero-heading"
            className="mt-3 max-w-[10ch] font-display text-[clamp(3.25rem,6.3vw,5.65rem)] leading-[0.84] font-medium tracking-[-0.065em] text-foreground"
          >
            {profile.fullName}
            <span className="text-primary">.</span>
          </h1>

          <h2 className="mt-5 max-w-[42rem] font-display text-[clamp(1.55rem,3vw,2.45rem)] leading-[1.08] font-medium tracking-[-0.045em] text-foreground sm:mt-6">
            {t(content.headline)}
          </h2>

          <p
            className="hero-intro mt-3 max-w-[39rem] text-sm leading-7 text-muted-foreground sm:mt-4 sm:text-base sm:leading-7"
            title={intro}
          >
            {intro}
          </p>

          <div className="mt-6 flex flex-wrap items-start gap-x-4 gap-y-4 sm:mt-7 sm:gap-x-5">
            <div className="max-w-56">
              <a
                href={primaryHref}
                title={primaryDescription}
                aria-label={`${primaryLabel}. ${primaryDescription}`}
                className="portfolio-primary-button inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {primaryLabel}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                {primaryDescription}
              </p>
            </div>

            {profile.cvUrl ? (
              <div className="max-w-56">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t("Buka dokumen daftar riwayat hidup dalam format PDF.")}
                  aria-label={t("Lihat atau unduh daftar riwayat hidup dalam format PDF")}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-5 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {t(content.cvCtaLabel)}
                </a>
                <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                  {t(content.cvCtaDescription)}
                </p>
              </div>
            ) : (
              <div className="max-w-56">
                <a
                  href={getEmailComposeHref(profile.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t("Buka Gmail untuk menulis email.")}
                  aria-label={t("Kirim email untuk menghubungi saya")}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-5 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {t(content.emailCtaLabel)} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                  {t(content.emailCtaDescription)}
                </p>
              </div>
            )}
          </div>

          {socialLinks.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 sm:mt-7">
              {socialLinks.slice(0, 4).map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t("Buka profil LinkedIn pada tab baru.")}
                  className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="relative order-2 mx-auto w-full max-w-[22rem] lg:max-w-[24rem] xl:max-w-[26rem]">
          <div className="hero-portrait-halo" aria-hidden="true" />
          <div className="hero-portrait-frame aspect-[4/4.7]">
            {profile.profileImageUrl ? (
              <Image
                src={profile.profileImageUrl}
                alt={`${t("Foto profil")} ${profile.fullName}`}
                fill
                priority
                sizes="(min-width: 1280px) 416px, (min-width: 1024px) 384px, (min-width: 640px) 352px, 84vw"
                className="object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_30%,rgba(164,139,255,0.2),transparent_58%),linear-gradient(145deg,var(--muted),var(--card))]">
                <span className="font-display text-8xl tracking-[-0.08em] text-primary/65 sm:text-9xl">
                  {getInitials(profile.fullName)}
                </span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div className="max-w-[75%] text-white">
                <p className="eyebrow text-white/70">{t(content.focusLabel)}</p>
                <p className="mt-2 text-sm leading-6 font-medium sm:text-base">
                  {t(profile.careerFocus ?? profile.professionalTitle)}
                </p>
              </div>
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md"
                aria-hidden="true"
              >
                <ArrowUpRight className="size-4 text-white" />
              </span>
            </div>
          </div>
          <div className="pointer-events-none absolute top-[16%] -right-4 hidden -rotate-90 font-mono text-[0.6rem] tracking-[0.22em] text-muted-foreground uppercase sm:block">
            Oryanda Saputra · Portfolio
          </div>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 -z-10 size-80 rounded-full bg-primary/[0.055] blur-3xl"
        aria-hidden="true"
      />
    </section>
  );
}