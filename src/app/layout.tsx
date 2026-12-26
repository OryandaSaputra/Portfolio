import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { cormorant, inter, manrope, plexMono } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { getSiteUrl } from "@/server/env";

import "./globals.css";

const siteUrl = new URL(getSiteUrl());

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Oryanda Saputra | Full-Stack Web Developer",
    template: "%s | Oryanda Saputra",
  },
  description:
    "Portofolio profesional Oryanda Saputra, Full-Stack Web Developer yang berfokus pada pengembangan aplikasi web, sistem informasi, dan dashboard operasional.",
  applicationName: "Portofolio Oryanda Saputra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Oryanda Saputra",
    title: "Oryanda Saputra | Full-Stack Web Developer",
    description:
      "Jelajahi pengalaman, keahlian teknis, pendidikan, sertifikat, sertifikasi, dan proyek pilihan Oryanda Saputra.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oryanda Saputra | Full-Stack Web Developer",
    description:
      "Jelajahi pengalaman, keahlian teknis, pendidikan, sertifikat, sertifikasi, dan proyek pilihan Oryanda Saputra.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          manrope.variable,
          cormorant.variable,
          plexMono.variable,
          "min-h-screen bg-background",
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
          storageKey="oryanda-portfolio-theme"
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
