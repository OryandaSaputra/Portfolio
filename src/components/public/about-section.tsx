import { ArrowUpRight, MapPin, Target } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import type { PublicProfile } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { localizeKnownPortfolioTerms } from "@/features/public/home/utils";

type AboutSectionProps = {
  profile: PublicProfile;
  content: LandingPageContent["about"];
};

export function AboutSection({ profile, content }: AboutSectionProps) {
  const hasSupportingInfo = Boolean(
    profile.careerFocus || profile.location || profile.professionalTitle,
  );

  if (!profile.about && !hasSupportingInfo) return null;

  const paragraphs = (profile.about ?? "")
    .split(/\n{2,}/)
    .filter(Boolean)
    .map(localizeKnownPortfolioTerms);

  return (
    <section id="about" className="editorial-section">
      <div className="editorial-container grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={content.eyebrow} index={content.index} title={content.title} />
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
            {content.description}
          </p>
        </div>

        <div className="pt-1">
          {paragraphs.length > 0 ? (
            <div className="max-w-3xl space-y-5 text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              {localizeKnownPortfolioTerms(profile.shortIntroduction ?? profile.professionalTitle)}
            </p>
          )}

          {hasSupportingInfo ? (
            <div className="mt-10 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
              {profile.careerFocus ? (
                <div className="flex gap-3">
                  <Target className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-muted-foreground">Fokus Profesional</p>
                    <p className="mt-2 text-sm leading-6 font-medium text-foreground">
                      {localizeKnownPortfolioTerms(profile.careerFocus)}
                    </p>
                  </div>
                </div>
              ) : null}
              {profile.location ? (
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-muted-foreground">Berdomisili di</p>
                    <p className="mt-2 text-sm leading-6 font-medium text-foreground">
                      {profile.location}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          <a href={content.linkHref} title={content.linkLabel} className="editorial-link mt-8">
            {content.linkLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
