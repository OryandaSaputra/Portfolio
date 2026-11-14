"use client";

import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PublicThemeToggle } from "@/components/public/public-theme-toggle";
import { usePublicI18n } from "@/components/public/public-i18n-provider";
import type { PublicNavigationItem } from "@/features/public/home/types";

type PublicHeaderProps = {
  siteName: string;
  items: PublicNavigationItem[];
  homeHref?: string;
  showContactCta?: boolean;
  contactCtaLabel?: string;
};

export function PublicHeader({
  siteName,
  items,
  homeHref = "#home",
  showContactCta = true,
  contactCtaLabel = "Hubungi Saya",
}: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");
  const { language, setLanguage, t } = usePublicI18n();

  const normalizedBrandName = siteName.trim().replace(/\.$/, "");
  const brandName =
    !normalizedBrandName || normalizedBrandName.includes("...") || normalizedBrandName.endsWith("…")
      ? "Oryanda Saputra"
      : normalizedBrandName;

  useEffect(() => {
    const sectionIds = items
      .map((item) => item.href)
      .filter((href) => href.startsWith("#"))
      .map((href) => href.slice(1));
    const sections = sectionIds
      .map((id) =>
        id === "credentials"
          ? document.getElementById("education") ??
            document.getElementById("certifications") ??
            document.getElementById(id)
          : document.getElementById(id),
      )
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      const currentPath = window.location.pathname;
      setActiveHref(items.find((item) => item.href === currentPath)?.href ?? "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const visibleId = visible.target.id;
          setActiveHref(
            visibleId === "education" || visibleId === "certifications"
              ? "#credentials"
              : `#${visibleId}`,
          );
        }
      },
      {
        rootMargin: "-24% 0px -62% 0px",
        threshold: [0, 0.12, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const languageLabel = language === "id" ? "Pilih bahasa" : "Choose language";

  return (
    <header className="public-header sticky top-0 z-50 border-b border-border/75 bg-background/90 backdrop-blur-xl">
      <div className="editorial-container flex min-h-[4.5rem] items-center justify-between gap-3 sm:gap-4">
        <a
          href={homeHref}
          className="group inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none"
          onClick={() => setMobileOpen(false)}
          aria-label={`${brandName}, ${t("Beranda").toLowerCase()}`}
          title={t("Kembali ke halaman beranda")}
        >
          <span className="font-display text-[clamp(1.05rem,2vw,1.6rem)] leading-none font-semibold tracking-[-0.055em] whitespace-nowrap text-foreground">
            {brandName}
            <span className="text-primary">.</span>
          </span>
        </a>

        <nav aria-label={t("Navigasi utama")} className="hidden items-center gap-3 lg:flex 2xl:gap-5">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              title={`${t("Buka bagian")} ${t(item.label)}.`}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={`group relative py-2 text-[0.76rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-none ${
                activeHref === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t(item.label)}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-200 ${
                  activeHref === item.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            className="language-switcher inline-flex items-center gap-0.5 rounded-full border border-border bg-card/70 p-0.5"
            role="group"
            aria-label={languageLabel}
          >
            <Languages className="ml-1.5 size-3.5 text-muted-foreground" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage("id")}
              aria-pressed={language === "id"}
              title="Bahasa Indonesia"
              className={`min-h-8 min-w-9 rounded-full px-2 text-[0.68rem] font-semibold transition-colors ${
                language === "id"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              title="English"
              className={`min-h-8 min-w-9 rounded-full px-2 text-[0.68rem] font-semibold transition-colors ${
                language === "en"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              EN
            </button>
          </div>

          <PublicThemeToggle />
          {showContactCta ? (
            <a
              href="#contact"
              title={t("Pindah ke bagian kontak untuk mengirim pesan atau membahas peluang kerja sama.")}
              aria-label={t("Hubungi saya melalui bagian kontak")}
              className="portfolio-primary-button hidden min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:inline-flex"
            >
              {t(contactCtaLabel)}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:hidden"
            aria-label={mobileOpen ? t("Tutup menu navigasi") : t("Buka menu navigasi")}
            title={mobileOpen ? t("Tutup menu") : t("Buka menu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-public-navigation"
            onClick={() => setMobileOpen((current) => !current)}
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-public-navigation"
          aria-label={t("Navigasi seluler")}
          className="border-t border-border bg-background px-5 py-4 lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {items.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                className={`flex min-h-11 items-center justify-between border-b border-border/70 py-2 text-sm transition-colors focus-visible:outline-none ${
                  activeHref === item.href ? "font-semibold text-primary" : "text-foreground hover:text-primary"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{t(item.label)}</span>
                <span className="font-mono text-[0.65rem] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
            {showContactCta ? (
              <a
                href="#contact"
                title={t("Pindah ke bagian kontak untuk mengirim pesan.")}
                className="portfolio-primary-button mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
                onClick={() => setMobileOpen(false)}
              >
                {t(contactCtaLabel)} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
