"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { PublicThemeToggle } from "@/components/public/public-theme-toggle";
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
  const normalizedBrandName = siteName.trim().replace(/\.$/, "");
  const brandName =
    !normalizedBrandName || normalizedBrandName.includes("...") || normalizedBrandName.endsWith("…")
      ? "Oryanda Saputra"
      : normalizedBrandName;

  return (
    <header className="sticky top-0 z-50 border-b border-border/75 bg-background/95 backdrop-blur-xl">
      <div className="editorial-container flex min-h-[4.5rem] items-center justify-between gap-3 sm:gap-4">
        <a
          href={homeHref}
          className="group inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none"
          onClick={() => setMobileOpen(false)}
          aria-label={`${brandName}, beranda`}
          title="Kembali ke halaman beranda"
        >
          <span className="font-display text-[clamp(1.05rem,2vw,1.6rem)] leading-none font-semibold tracking-[-0.055em] whitespace-nowrap text-foreground">
            {brandName}
            <span className="text-primary">.</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-4 xl:flex 2xl:gap-5">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              title={`Buka bagian ${item.label}.`}
              className="group relative py-2 text-[0.76rem] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <PublicThemeToggle />
          {showContactCta ? (
            <a
              href="#contact"
              title="Pindah ke bagian kontak untuk mengirim pesan atau membahas peluang kerja sama."
              aria-label="Hubungi saya melalui bagian kontak"
              className="portfolio-primary-button hidden min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:inline-flex"
            >
              {contactCtaLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none xl:hidden"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            title={mobileOpen ? "Tutup menu" : "Buka menu"}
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
          aria-label="Navigasi seluler"
          className="border-t border-border bg-background px-5 py-4 xl:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {items.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center justify-between border-b border-border/70 py-2 text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none"
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[0.65rem] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
            {showContactCta ? (
              <a
                href="#contact"
                title="Pindah ke bagian kontak untuk mengirim pesan."
                className="portfolio-primary-button mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
                onClick={() => setMobileOpen(false)}
              >
                Hubungi Saya <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
