import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type ContactCtaSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["contact"];
};

export function ContactCtaSection({ profile, socialLinks, content }: ContactCtaSectionProps) {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="ambient-contact relative mx-auto max-w-7xl overflow-hidden rounded-[1.4rem] px-6 py-12 text-[#f5f1e9] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 -right-8 size-56 rounded-full border border-violet-300/15"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#c7b7f8]">{content.eyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              {content.title}
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              {content.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
              <a
                href={`mailto:${profile.email}`}
                title="Buka aplikasi email untuk mengirim pesan."
                className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <Mail className="size-4" aria-hidden="true" />
                {profile.email}
              </a>
              {profile.phone ? (
                <a
                  href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                  title="Hubungi melalui telepon."
                  className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {profile.phone}
                </a>
              ) : null}
              {profile.location ? (
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" />
                  {profile.location}
                </span>
              ) : null}
            </div>
          </div>
          <div className="w-fit">
            <a
              href={`mailto:${profile.email}`}
              title="Buka aplikasi email dengan alamat tujuan yang sudah disiapkan."
              aria-label="Kirim email untuk menghubungi saya"
              className="inline-flex min-h-12 w-fit items-center gap-4 rounded-full bg-[#f4f0e8] px-6 text-sm font-semibold text-[#1d1b18] transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171720] focus-visible:outline-none"
            >
              {content.buttonLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <p className="mt-3 max-w-56 text-xs leading-5 text-white/60">
              {content.buttonDescription}
            </p>
          </div>
        </div>
        {socialLinks.length > 0 ? (
          <div className="relative mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
            <p className="eyebrow text-white/40">{content.socialLabel}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Buka profil ${link.label} pada tab baru.`}
                  className="inline-flex items-center gap-1 text-xs text-white/65 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
