import Image from "next/image";
import { ArrowUpRight, Download, MapPin } from "lucide-react";

import { getInitials, localizeKnownPortfolioTerms } from "@/features/public/home/utils";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";

type HeroSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  hasPublishedProjects: boolean;
};

export function HeroSection({ profile, socialLinks, hasPublishedProjects }: HeroSectionProps) {
  const primaryHref = hasPublishedProjects ? "#projects" : "#contact";
  const primaryLabel = hasPublishedProjects ? "Lihat Proyek" : "Hubungi Saya";
  const primaryDescription = hasPublishedProjects
    ? "Buka daftar karya, peran, dan teknologi yang pernah saya kerjakan."
    : "Kirim pesan untuk membahas pertanyaan atau peluang kerja sama.";
  const intro = localizeKnownPortfolioTerms(profile.shortIntroduction ?? profile.careerFocus ?? profile.professionalTitle);

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div className="hero-layout editorial-container grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
        <div className="hero-copy relative z-10 order-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow inline-flex items-center gap-2 text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {localizeKnownPortfolioTerms(profile.heroTagline ?? "Portofolio Profesional")}
            </span>
            {profile.location ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            ) : null}
          </div>

          <p className="eyebrow mt-5 text-muted-foreground sm:mt-6">{localizeKnownPortfolioTerms(profile.professionalTitle)}</p>
          <h1
            id="hero-heading"
            className="mt-3 max-w-[10ch] font-display text-[clamp(3.25rem,6.3vw,5.65rem)] leading-[0.84] font-medium tracking-[-0.065em] text-foreground"
          >
            {profile.fullName}
            <span className="text-primary">.</span>
          </h1>

          <p className="hero-intro mt-5 max-w-[39rem] text-base leading-7 text-muted-foreground sm:mt-6 sm:text-[1.05rem] sm:leading-7" title={intro}>
            {intro}
          </p>

          <div className="mt-6 flex flex-wrap items-start gap-x-4 gap-y-4 sm:mt-7 sm:gap-x-5">
            <div className="max-w-56">
              <a
                href={primaryHref}
                title={primaryDescription}
                aria-label={`${primaryLabel}. ${primaryDescription}`}
                className="portfolio-primary-button inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {primaryLabel}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">{primaryDescription}</p>
            </div>

            {profile.cvUrl ? (
              <div className="max-w-56">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka dokumen daftar riwayat hidup dalam format PDF."
                  aria-label="Lihat atau unduh daftar riwayat hidup dalam format PDF"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Lihat / Unduh CV
                </a>
                <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                  Buka atau simpan dokumen riwayat hidup saya dalam format PDF.
                </p>
              </div>
            ) : (
              <div className="max-w-56">
                <a
                  href={`mailto:${profile.email}`}
                  title="Buka aplikasi email untuk mengirim pesan."
                  aria-label="Kirim email untuk menghubungi saya"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Kirim Email <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <p className="mt-2 max-w-52 text-xs leading-5 text-muted-foreground">
                  Hubungi saya melalui email untuk pertanyaan atau peluang kerja sama.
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
                  title={`Buka profil ${link.label} pada tab baru.`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                alt={`Foto profil ${profile.fullName}`}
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
                <p className="eyebrow text-white/70">Fokus Saat Ini</p>
                <p className="mt-2 text-sm leading-6 font-medium sm:text-base">
                  {localizeKnownPortfolioTerms(profile.careerFocus ?? profile.professionalTitle)}
                </p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md" aria-hidden="true">
                <ArrowUpRight className="size-4 text-white" />
              </span>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 top-[16%] hidden -rotate-90 font-mono text-[0.6rem] tracking-[0.22em] text-muted-foreground uppercase sm:block">
            Oryanda Saputra · Portofolio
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
