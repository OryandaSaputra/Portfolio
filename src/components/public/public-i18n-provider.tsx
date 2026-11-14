"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import {
  translatePortfolioText,
  type PublicLanguage,
} from "@/features/public/i18n/translations";

type PublicI18nContextValue = {
  language: PublicLanguage;
  setLanguage: (language: PublicLanguage) => void;
  t: (value: string | null | undefined) => string;
};

const PublicI18nContext = createContext<PublicI18nContextValue | null>(null);

type PublicI18nProviderProps = {
  children: ReactNode;
  initialLanguage?: PublicLanguage;
};

export function PublicI18nProvider({
  children,
  initialLanguage = "id",
}: PublicI18nProviderProps) {
  const [language, setLanguageState] = useState<PublicLanguage>(initialLanguage);

  const setLanguage = useCallback((nextLanguage: PublicLanguage) => {
    setLanguageState(nextLanguage);

    try {
      window.localStorage.setItem("oryanda-portfolio-language", nextLanguage);
    } catch {
      // Cookie persistence below remains available if local storage is blocked.
    }

    try {
      document.cookie = `oryanda-portfolio-language=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax`;
      document.documentElement.lang = nextLanguage;
    } catch {
      // The UI language still changes even if browser persistence is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      const hasLanguageCookie = document.cookie
        .split(";")
        .some((cookie) => cookie.trim().startsWith("oryanda-portfolio-language="));
      const storedLanguage = window.localStorage.getItem("oryanda-portfolio-language");

      if (
        !hasLanguageCookie &&
        (storedLanguage === "id" || storedLanguage === "en") &&
        storedLanguage !== language
      ) {
        setLanguageState(storedLanguage);
      }
    } catch {
      // The default Indonesian language remains available without browser storage.
    }
  }, [language]);

  const value = useMemo<PublicI18nContextValue>(
    () => ({
      language,
      setLanguage,
      t: (text) => translatePortfolioText(text, language),
    }),
    [language, setLanguage],
  );

  return (
    <PublicI18nContext.Provider value={value}>
      <div className="public-language-root" data-language={language}>
        {children}
      </div>
    </PublicI18nContext.Provider>
  );
}

export function usePublicI18n() {
  const context = useContext(PublicI18nContext);

  if (!context) {
    throw new Error("usePublicI18n must be used within PublicI18nProvider.");
  }

  return context;
}
