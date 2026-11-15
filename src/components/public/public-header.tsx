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
    let animationFrameId: number | null = null;

    // Defer the initial state update to the next animation frame.
    // This keeps the effect focused on subscribing to browser events and
    // avoids synchronous state updates inside the effect body.
    const scheduleUpdate = (callback: () => void) => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        callback();
      });
    };

    const cancelScheduledUpdate = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const currentPath = window.location.pathname;

    // Keep the Proyek item active on the catalog and project detail routes.
    const activeRoute = items.find((item) => {
      const target = new URL(item.href, window.location.origin);

      return (
        target.pathname !== "/" &&
        (currentPath === target.pathname || currentPath.startsWith(`${target.pathname}/`))
      );
    });

    if (activeRoute) {
      scheduleUpdate(() => setActiveHref(activeRoute.href));
      return cancelScheduledUpdate;
    }

    // Resolve same-page anchors, including links that point back to the home page.
    const sectionTargets = items
      .map((item) => {
        const target = new URL(item.href, window.location.origin);

        if (!target.hash || target.pathname !== currentPath) {
          return null;
        }

        const sectionId = target.hash.slice(1);
        const section =
          document.getElementById(sectionId) ??
          (sectionId === "credentials"
            ? document.getElementById("education") ?? document.getElementById("certifications")
            : null);

        return section ? { href: item.href, section } : null;
      })
      .filter(
        (target): target is { href: string; section: HTMLElement } => target !== null,
      );

    if (sectionTargets.length === 0) {
      scheduleUpdate(() => setActiveHref(""));
      return cancelScheduledUpdate;
    }

    const header = document.querySelector<HTMLElement>(".public-header");

    // Select the last section whose top has passed the activation line.
    // This works more reliably for tall sections than comparing intersection ratios.
    const updateActiveSection = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 72;
      const activationLine = headerHeight + Math.min(112, window.innerHeight * 0.18);
      let activeTarget = sectionTargets[0];

      for (const target of sectionTargets) {
        if (target.section.getBoundingClientRect().top <= activationLine) {
          activeTarget = target;
        } else {
          break;
        }
      }

      setActiveHref(activeTarget.href);
    };

    const scheduleActiveSectionUpdate = () => {
      scheduleUpdate(updateActiveSection);
    };

    // Run the first measurement asynchronously, then respond to browser events.
    scheduleActiveSectionUpdate();
    window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveSectionUpdate);
    window.addEventListener("hashchange", scheduleActiveSectionUpdate);
    window.addEventListener("popstate", scheduleActiveSectionUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleActiveSectionUpdate);
      window.removeEventListener("resize", scheduleActiveSectionUpdate);
      window.removeEventListener("hashchange", scheduleActiveSectionUpdate);
      window.removeEventListener("popstate", scheduleActiveSectionUpdate);
      cancelScheduledUpdate();
    };
  }, [items]);

  const languageLabel = language === "id" ? "Pilih bahasa" : "Choose language";

  return (
    <header className="public-header sticky top-0 z-50 border-b border-border/75 bg-background/90 backdrop-blur-xl">
      <div className="editorial-container flex min-h-18 items-center justify-between gap-3 sm:gap-4">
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
              className={`group relative py-2 text-[0.76rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-none ${activeHref === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {t(item.label)}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-200 ${activeHref === item.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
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
              className={`min-h-8 min-w-9 rounded-full px-2 text-[0.68rem] font-semibold transition-colors ${language === "id"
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
              className={`min-h-8 min-w-9 rounded-full px-2 text-[0.68rem] font-semibold transition-colors ${language === "en"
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
                className={`flex min-h-11 items-center justify-between border-b border-border/70 py-2 text-sm transition-colors focus-visible:outline-none ${activeHref === item.href ? "font-semibold text-primary" : "text-foreground hover:text-primary"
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
