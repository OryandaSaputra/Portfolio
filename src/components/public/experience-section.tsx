"use client";

import { ArrowDown, ArrowUpRight, Building2, CalendarDays, MapPin, UsersRound } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import { parseDescriptionBlocks, stripLeadingBullet } from "@/features/public/home/formatters";
import type { PublicExperience, PublicOrganizationExperience } from "@/features/public/home/types";
import { formatPublicDateRange } from "@/features/public/i18n/translations";
import type { LandingPageContent } from "@/features/public/site/landing-content";

type ExperienceSectionProps = {
  experiences: PublicExperience[];
  organizations: PublicOrganizationExperience[];
  content: LandingPageContent["experience"];
};

type TimelineEntry =
  | {
      id: string;
      kind: "work";
      startDate: string;
      endDate: string | null;
      isCurrent: boolean;
      position: string;
      organization: string;
      description: string | null;
      location: string | null;
      employmentType: string | null;
      responsibilities: string[];
      technologies: string[];
      achievements: string[];
    }
  | {
      id: string;
      kind: "organization";
      startDate: string;
      endDate: string | null;
      isCurrent: boolean;
      position: string;
      organization: string;
      description: string | null;
      location: null;
      employmentType: null;
      responsibilities: string[];
      technologies: string[];
      achievements: string[];
    };

export function ExperienceSection({ experiences, organizations, content }: ExperienceSectionProps) {
  const { language, t } = usePublicI18n();
  if (experiences.length === 0 && organizations.length === 0) return null;

  const entries: TimelineEntry[] = [
    ...experiences.map((item) => ({
      id: item.id,
      kind: "work" as const,
      startDate: item.startDate,
      endDate: item.endDate,
      isCurrent: item.isCurrent,
      position: t(item.position),
      organization: item.company,
      description: t(item.description),
      location: item.location,
      employmentType: t(item.employmentType),
      responsibilities: item.responsibilities
        .map((entry) => stripLeadingBullet(t(entry)))
        .filter(Boolean),
      technologies: item.technologies,
      achievements: item.achievements.map((entry) => stripLeadingBullet(t(entry))).filter(Boolean),
    })),
    ...organizations.map((item) => ({
      id: item.id,
      kind: "organization" as const,
      startDate: item.startDate,
      endDate: item.endDate,
      isCurrent: item.isCurrent,
      position: t(item.position),
      organization: item.organization,
      description: t(item.description),
      location: null,
      employmentType: null,
      responsibilities: item.responsibilities
        .map((entry) => stripLeadingBullet(t(entry)))
        .filter(Boolean),
      technologies: [],
      achievements: [],
    })),
  ].sort((a, b) => {
    if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });

  return (
    <section id="experience" className="editorial-section experience-section">
      <div className="editorial-container experience-layout">
        <div className="experience-intro">
          <SectionHeading
            eyebrow={t(content.eyebrow)}
            index={t(content.index)}
            title={t(content.title)}
          />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            {t(content.description)}
          </p>
        </div>

        <div className="experience-list">
          {entries.map((entry, index) => {
            const descriptionBlocks = parseDescriptionBlocks(entry.description);

            return (
              <details
                key={`${entry.kind}-${entry.id}`}
                className="timeline-item"
                open={index === 0}
              >
                <summary className="experience-summary rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none">
                  <div className="experience-summary-main">
                    <span className="experience-kind">
                      {entry.kind === "work" ? (
                        <Building2 className="size-3.5" aria-hidden="true" />
                      ) : (
                        <UsersRound className="size-3.5" aria-hidden="true" />
                      )}
                      {entry.kind === "work" ? t("Pengalaman Kerja") : t("Organisasi")}
                    </span>
                    <h3>{entry.position}</h3>
                    <p>{entry.organization}</p>
                  </div>
                  <div className="experience-summary-meta">
                    <span>
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {formatPublicDateRange(
                        entry.startDate,
                        entry.endDate,
                        entry.isCurrent,
                        language,
                      )}
                    </span>
                    <ArrowDown className="experience-chevron size-4" aria-hidden="true" />
                  </div>
                </summary>

                <div className="experience-details">
                  {descriptionBlocks.map((block, blockIndex) =>
                    block.type === "paragraph" ? (
                      <p
                        key={`${entry.id}-desc-p-${blockIndex}`}
                        className="experience-description"
                      >
                        {block.text}
                      </p>
                    ) : (
                      <ul
                        key={`${entry.id}-desc-ul-${blockIndex}`}
                        className="experience-responsibilities"
                      >
                        {block.items.map((item, itemIndex) => (
                          <li key={`${entry.id}-desc-li-${blockIndex}-${itemIndex}`}>{item}</li>
                        ))}
                      </ul>
                    ),
                  )}
                  {entry.location || entry.employmentType ? (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                      {entry.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {entry.location}
                        </span>
                      ) : null}
                      {entry.employmentType ? <span>{entry.employmentType}</span> : null}
                    </div>
                  ) : null}
                  {entry.responsibilities.length > 0 ? (
                    <ul className="experience-responsibilities">
                      {entry.responsibilities.map((item, itemIndex) => (
                        <li key={`${entry.id}-resp-${itemIndex}`}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {entry.achievements.length > 0 ? (
                    <div className="experience-achievements">
                      <p className="eyebrow">{t("Kontribusi Utama")}</p>
                      <ul>
                        {entry.achievements.map((item, itemIndex) => (
                          <li key={`${entry.id}-ach-${itemIndex}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {entry.technologies.length > 0 ? (
                    <div className="experience-tags">
                      {entry.technologies.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  ) : null}
                  {entry.kind === "work" ? (
                    <a
                      href="#contact"
                      className="editorial-link w-fit rounded-sm text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      {t("Diskusikan Peluang Serupa")}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
