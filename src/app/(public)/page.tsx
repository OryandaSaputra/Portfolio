import { AboutSection } from "@/components/public/about-section";
import { CertificationsSection } from "@/components/public/certifications-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { EducationSection } from "@/components/public/education-section";
import { ExperienceSection } from "@/components/public/experience-section";
import { FeaturedProjectsSection } from "@/components/public/featured-projects-section";
import { HeroSection } from "@/components/public/hero-section";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { ScrollReveal } from "@/components/public/scroll-reveal";
import { SkillsSection } from "@/components/public/skills-section";
import { getPublicHomePageData } from "@/features/public/home/queries";
import type { PublicNavigationItem } from "@/features/public/home/types";
import { localizeKnownPortfolioTerms } from "@/features/public/home/utils";

export const dynamic = "force-dynamic";

export default async function PublicHomePage() {
  const data = await getPublicHomePageData();
  const profile = data.profile;

  if (!profile) {
    return (
      <div className="site-shell min-h-screen">
        <PublicHeader
          siteName={data.settings.siteName}
          items={[{ label: "Beranda", href: "#home" }]}
          showContactCta={false}
        />
        <main id="main-content" className="editorial-container flex min-h-[70svh] items-center py-24">
          <section id="home" className="max-w-3xl">
            <p className="eyebrow text-primary">Portofolio profesional</p>
            <h1 className="mt-5 font-display text-6xl leading-[0.9] font-medium tracking-[-0.06em] text-foreground sm:text-8xl">
              Awal dari kehadiran digital yang bermakna.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              Profil publik belum diatur. Lengkapi informasi profil melalui panel administrasi agar
              portofolio dapat ditampilkan.
            </p>
            <a href="/admin" className="editorial-link mt-8">
              Buka panel administrasi
            </a>
          </section>
        </main>
        <PublicFooter
          siteName={data.settings.siteName}
          siteTagline={localizeKnownPortfolioTerms(data.settings.siteTagline)}
          socialLinks={[]}
        />
      </div>
    );
  }

  const hasAbout = Boolean(profile.about || profile.careerFocus || profile.location);
  const hasExperience = data.experiences.length > 0 || data.organizationExperiences.length > 0;
  const hasCredentials = data.educations.length > 0 || data.certifications.length > 0;

  const navigationItems: PublicNavigationItem[] = [
    { label: "Beranda", href: "#home" },
    { label: "Proyek", href: "#projects" },
    ...(hasAbout ? [{ label: "Tentang", href: "#about" }] : []),
    ...(hasExperience ? [{ label: "Pengalaman", href: "#experience" }] : []),
    ...(data.skillCategories.length > 0 ? [{ label: "Keahlian", href: "#expertise" }] : []),
    ...(hasCredentials
      ? [{ label: "Pendidikan & Sertifikasi", href: "#credentials" }]
      : []),
    { label: "Kontak", href: "#contact" },
  ];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.professionalTitle,
    description: profile.shortIntroduction ?? profile.careerFocus ?? undefined,
    email: `mailto:${profile.email}`,
    address: profile.location
      ? { "@type": "PostalAddress", addressLocality: profile.location }
      : undefined,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    sameAs: data.socialLinks.map((link) => link.url),
  };

  return (
    <div className="site-shell min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main-content"
        className="portfolio-primary-button fixed left-4 top-4 z-[100] -translate-y-24 rounded-full px-5 py-3 text-sm font-semibold transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Lewati ke konten utama
      </a>
      <PublicHeader siteName={data.settings.siteName} items={navigationItems} />
      <main id="main-content">
        <HeroSection
          profile={profile}
          socialLinks={data.socialLinks}
          hasPublishedProjects={data.featuredProjects.length > 0}
        />
        <ScrollReveal>
          <FeaturedProjectsSection projects={data.featuredProjects} />
        </ScrollReveal>
        {hasAbout ? (
          <ScrollReveal>
            <AboutSection profile={profile} />
          </ScrollReveal>
        ) : null}
        {hasExperience ? (
          <ScrollReveal>
            <ExperienceSection
              experiences={data.experiences}
              organizations={data.organizationExperiences}
            />
          </ScrollReveal>
        ) : null}
        {data.skillCategories.length > 0 ? (
          <ScrollReveal>
            <SkillsSection categories={data.skillCategories} />
          </ScrollReveal>
        ) : null}
        {hasCredentials ? <div id="credentials" className="scroll-mt-24" aria-hidden="true" /> : null}
        {data.educations.length > 0 ? (
          <ScrollReveal>
            <EducationSection educations={data.educations} />
          </ScrollReveal>
        ) : null}
        {data.certifications.length > 0 ? (
          <ScrollReveal>
            <CertificationsSection certifications={data.certifications} />
          </ScrollReveal>
        ) : null}
        <ScrollReveal>
          <ContactCtaSection profile={profile} socialLinks={data.socialLinks} />
        </ScrollReveal>
      </main>
      <PublicFooter
        siteName={data.settings.siteName}
        siteTagline={localizeKnownPortfolioTerms(data.settings.siteTagline ?? profile.professionalTitle)}
        socialLinks={data.socialLinks}
      />
    </div>
  );
}
