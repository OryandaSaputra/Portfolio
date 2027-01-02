import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";

import { AboutSection } from "@/components/public/about-section";
import { CertificationsSection } from "@/components/public/certifications-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { EducationSection } from "@/components/public/education-section";
import { ExperienceSection } from "@/components/public/experience-section";
import { FeaturedProjectsSection } from "@/components/public/featured-projects-section";
import { HeroSection } from "@/components/public/hero-section";
import { ProfileSetupNotice } from "@/components/public/profile-setup-notice";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";
import { ScrollReveal } from "@/components/public/scroll-reveal";
import { SkillsSection } from "@/components/public/skills-section";
import { getPublicHomePageData } from "@/features/public/home/queries";
import type { PublicNavigationItem } from "@/features/public/home/types";
import type { LandingSectionKey } from "@/features/public/site/landing-content";
import { getPublicSiteSeoSettings } from "@/features/public/site/queries";
import { getSiteUrl } from "@/server/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPublicSiteSeoSettings();

  return {
    title: { absolute: seo.title },
    description: seo.description,
    applicationName: seo.siteName,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      siteName: seo.siteName,
      type: "website",
      locale: "id_ID",
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function PublicHomePage() {
  const data = await getPublicHomePageData();
  const profile = data.profile;
  const landing = data.settings.landingContent;

  if (!profile) {
    return (
      <PublicI18nProvider>
        <div className="site-shell min-h-screen">
          <PublicHeader
            siteName={data.settings.siteName}
            items={[{ label: "Beranda", href: "#home" }]}
            showContactCta={false}
          />
          <main id="main-content">
            <ProfileSetupNotice />
          </main>
          <PublicFooter
            siteName={data.settings.siteName}
            siteTagline={data.settings.siteTagline}
            socialLinks={[]}
          />
        </div>
      </PublicI18nProvider>
    );
  }

  const hasProjects = landing.projects.visible;
  const hasAbout =
    landing.about.visible &&
    Boolean(profile.about || profile.shortIntroduction || profile.careerFocus || profile.location);
  const hasExperience =
    landing.experience.visible &&
    (data.experiences.length > 0 || data.organizationExperiences.length > 0);
  const hasSkills = landing.skills.visible && data.skillCategories.length > 0;
  const hasEducation = landing.education.visible && data.educations.length > 0;
  const hasCertifications = landing.certifications.visible && data.certifications.length > 0;

  const orderedSectionKeys = (Object.keys(landing.sectionOrder) as LandingSectionKey[]).sort(
    (first, second) => landing.sectionOrder[first] - landing.sectionOrder[second],
  );

  const firstCredentialKey = orderedSectionKeys.find(
    (key) =>
      (key === "education" && hasEducation) || (key === "certifications" && hasCertifications),
  );

  const navigationItems: PublicNavigationItem[] = [
    { label: "Beranda", href: "#home" },
    ...orderedSectionKeys.flatMap((key): PublicNavigationItem[] => {
      switch (key) {
        case "projects":
          return hasProjects ? [{ label: "Proyek", href: "#projects" }] : [];
        case "about":
          return hasAbout ? [{ label: "Tentang", href: "#about" }] : [];
        case "experience":
          return hasExperience ? [{ label: "Pengalaman", href: "#experience" }] : [];
        case "skills":
          return hasSkills ? [{ label: "Keahlian", href: "#expertise" }] : [];
        case "education":
        case "certifications":
          return key === firstCredentialKey
            ? [{ label: "Pendidikan & Kredensial", href: "#credentials" }]
            : [];
        case "contact":
          return landing.contact.visible ? [{ label: "Kontak", href: "#contact" }] : [];
        default:
          return [];
      }
    }),
  ];

  const sectionElements: Record<LandingSectionKey, ReactNode | null> = {
    projects: hasProjects ? (
      <ScrollReveal>
        <FeaturedProjectsSection projects={data.featuredProjects} content={landing.projects} />
      </ScrollReveal>
    ) : null,
    about: hasAbout ? (
      <ScrollReveal>
        <AboutSection profile={profile} content={landing.about} />
      </ScrollReveal>
    ) : null,
    experience: hasExperience ? (
      <ScrollReveal>
        <ExperienceSection
          experiences={data.experiences}
          organizations={data.organizationExperiences}
          content={landing.experience}
        />
      </ScrollReveal>
    ) : null,
    skills: hasSkills ? (
      <ScrollReveal>
        <SkillsSection
          categories={data.skillCategories}
          projects={data.featuredProjects}
          content={landing.skills}
        />
      </ScrollReveal>
    ) : null,
    education: hasEducation ? (
      <ScrollReveal>
        <EducationSection educations={data.educations} content={landing.education} />
      </ScrollReveal>
    ) : null,
    certifications: hasCertifications ? (
      <ScrollReveal>
        <CertificationsSection
          certifications={data.certifications}
          content={landing.certifications}
        />
      </ScrollReveal>
    ) : null,
    contact: landing.contact.visible ? (
      <ScrollReveal>
        <ContactCtaSection
          profile={profile}
          socialLinks={data.socialLinks}
          content={landing.contact}
        />
      </ScrollReveal>
    ) : null,
  };

  const knowsAbout = Array.from(
    new Set(data.skillCategories.flatMap((category) => category.skills.map((skill) => skill.name))),
  ).slice(0, 15);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.professionalTitle,
    description: profile.shortIntroduction ?? profile.careerFocus ?? undefined,
    image: profile.profileImageUrl ?? undefined,
    email: `mailto:${profile.email}`,
    address: profile.location
      ? { "@type": "PostalAddress", addressLocality: profile.location }
      : undefined,
    url: getSiteUrl(),
    sameAs: data.socialLinks.map((link) => link.url),
    knowsAbout: knowsAbout.length > 0 ? knowsAbout : undefined,
  };

  return (
    <PublicI18nProvider>
      <div className="site-shell min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="portfolio-primary-button fixed top-4 left-4 z-[100] -translate-y-24 rounded-full px-5 py-3 text-sm font-semibold transition-transform focus:translate-y-0 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none"
        >
          Lewati ke konten utama
        </a>
        <PublicHeader
          siteName={data.settings.siteName}
          items={navigationItems}
          showContactCta={landing.contact.visible}
          contactCtaLabel={landing.contact.buttonLabel}
          contactEmail={profile.email}
        />
        <main id="main-content">
          <HeroSection
            profile={profile}
            socialLinks={data.socialLinks}
            content={{
              ...landing.hero,
              primaryCtaHref:
                landing.hero.primaryCtaHref === "#projects" && !hasProjects
                  ? landing.contact.visible
                    ? "#contact"
                    : "#home"
                  : landing.hero.primaryCtaHref,
            }}
          />
          {orderedSectionKeys.map((key) => {
            const section = sectionElements[key];
            if (!section) return null;

            return (
              <Fragment key={key}>
                {key === firstCredentialKey ? (
                  <div id="credentials" className="scroll-mt-24" aria-hidden="true" />
                ) : null}
                {section}
              </Fragment>
            );
          })}
        </main>
        <PublicFooter
          siteName={data.settings.siteName}
          siteTagline={data.settings.siteTagline ?? profile.professionalTitle}
          socialLinks={data.socialLinks}
        />
      </div>
    </PublicI18nProvider>
  );
}

//
