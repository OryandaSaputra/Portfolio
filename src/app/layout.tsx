import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { cormorant, inter, manrope, plexMono } from "@/lib/fonts";
import { cn } from "@/lib/utils";

import "./globals.css";

const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: publicSiteUrl ? new URL(publicSiteUrl) : undefined,
  title: {
    default: "Oryanda Saputra | Professional Portfolio",
    template: "%s | Oryanda Saputra",
  },
  description:
    "Professional portfolio of Oryanda Saputra, an Informatics Engineering graduate focused on web application development, information systems, and software engineering.",
  applicationName: "Oryanda Saputra Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Oryanda Saputra",
    title: "Oryanda Saputra | Professional Portfolio",
    description:
      "Explore Oryanda Saputra’s experience, skills, education, certifications, and selected projects.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Oryanda Saputra | Professional Portfolio",
    description:
      "Explore Oryanda Saputra’s experience, skills, education, certifications, and selected projects.",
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
    <html lang="en" suppressHydrationWarning>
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
      </body>
    </html>
  );
}
