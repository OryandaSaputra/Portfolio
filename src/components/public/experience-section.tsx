"use client";

import { ArrowDown, ArrowUpRight, Building2, MapPin, UsersRound } from "lucide-react";

import { SectionHeading } from "@/components/public/section-heading";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicExperience, PublicOrganizationExperience } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { formatPublicDateRange } from "@/features/public/i18n/translations";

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
      responsibilities: item.responsibilities.map(t),
      technologies: item.technologies,
      achievements: item.achievements.map(t),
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
      responsibilities: item.responsibilities.map(t),
      technologies: [],
      achievements: [],
    })),
  ].sort((a, b) => {
    if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });

  return (
    <section id="experience" className="editorial-section">
      <div className="editorial-container">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow={t(content.eyebrow)} index={t(content.index)} title={t(content.title)} />
          <p className="max-w-xl pb-1 text-sm leading-7 text-muted-foreground sm:text-base">
            {t(content.description)}
          </p>
        </div>

        <div className="relative mt-8 border-t border-border pt-2 sm:mt-10">
          <div className="timeline-track" aria-hidden="true" />
          <div className="divide-y divide-border">
            {entries.map((entry) => (
              <details
                key={`${entry.kind}-${entry.id}`}
                className="timeline-item group relative py-4 pl-7 sm:py-5 sm:pl-9"
              >
                <span
                  className="absolute top-7 left-0 size-2.5 rounded-full border-2 border-background bg-primary ring-1 ring-primary/30"
                  aria-hidden="true"
                />
                <summary className="grid cursor-pointer list-none gap-3 outline-none marker:hidden sm:grid-cols-[0.28fr_0.72fr] sm:items-center sm:gap-7 [&::-webkit-details-marker]:hidden">
                  <div>
                    <p className="font-mono text-[0.68rem] tracking-wide text-primary">
                      {formatPublicDateRange(entry.startDate, entry.endDate, entry.isCurrent, language)}
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-[0.62rem] font-medium tracking-[0.13em] text-muted-foreground uppercase">
                      {entry.kind === "work" ? (
                        <Building2 className="size-3" aria-hidden="true" />
                      ) : (
                        <UsersRound className="size-3" aria-hidden="true" />
                      )}
                      {entry.kind === "work" ? t("Pengalaman Kerja") : t("Organisasi")}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl leading-tight font-medium text-foreground sm:text-2xl">
                        {entry.position}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-primary">{entry.organization}</p>
                    </div>
                    <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary/50 group-hover:text-primary">
                      <ArrowDown className="timeline-chevron size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </summary>

                <div className="mt-4 grid gap-4 sm:ml-[28%] sm:pl-7">
                  {entry.description ? (
                    <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                      {entry.description}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    {entry.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {entry.location}
                      </span>
                    ) : null}
                    {entry.employmentType ? <span>{entry.employmentType}</span> : null}
                  </div>
                  {entry.responsibilities.length > 0 ? (
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {entry.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm leading-6 text-muted-foreground"
                        >
                          <span className="mt-[0.65rem] size-1 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {entry.achievements.length > 0 ? (
                    <div className="border-l-2 border-primary/50 bg-primary/[0.045] px-4 py-3">
                      <p className="eyebrow text-primary">{t("Kontribusi Utama")}</p>
                      <ul className="mt-2 space-y-2">
                        {entry.achievements.map((item) => (
                          <li key={item} className="text-sm leading-6 text-foreground">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {entry.technologies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {entry.technologies.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border px-3 py-1 text-[0.68rem] text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <a
                    href="#contact"
                    className="inline-flex min-h-9 w-fit items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-foreground hover:underline"
                  >
                    {t("Diskusikan Peluang Serupa")}{" "}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
