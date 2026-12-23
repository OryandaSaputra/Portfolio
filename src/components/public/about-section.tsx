"use client";

import { ArrowUpRight, MapPin, Target } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicProfile } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type AboutSectionProps = {
  profile: PublicProfile;
  content: LandingPageContent["about"];
};

export function AboutSection({ profile, content }: AboutSectionProps) {
  const { t } = usePublicI18n();
  const hasSupportingInfo = Boolean(
    profile.careerFocus || profile.location || profile.professionalTitle,
  );

  if (!profile.about && !hasSupportingInfo) return null;

  const paragraphs = (profile.about ?? "")
    .split(/\n{2,}/)
    .filter(Boolean)
    .map(t);

  return (
    <section id="about" className="editorial-section">
      <div className="editorial-container grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(content.title)}
          />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            {t(content.description)}
          </p>
        </div>

        <div className="pt-1">
          {paragraphs.length > 0 ? (
            <div className="max-w-3xl space-y-4 text-[0.96rem] leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              {t(profile.shortIntroduction ?? profile.professionalTitle)}
            </p>
          )}

          {hasSupportingInfo ? (
            <div className="mt-8 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
              {profile.careerFocus ? (
                <div className="flex gap-3">
                  <Target className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-muted-foreground">{t("Fokus Profesional")}</p>
                    <p className="mt-2 text-sm leading-6 font-medium text-foreground">
                      {t(profile.careerFocus)}
                    </p>
                  </div>
                </div>
              ) : null}
              {profile.location ? (
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-muted-foreground">{t("Berdomisili di")}</p>
                    <p className="mt-2 text-sm leading-6 font-medium text-foreground">
                      {profile.location}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          <a href={content.linkHref} title={t(content.linkLabel)} className="editorial-link mt-7">
            {t(content.linkLabel)} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
