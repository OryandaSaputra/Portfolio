"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";

import type { PublicLanguage } from "@/features/public/i18n/translations";

type PublicI18nContextValue = {
  language: PublicLanguage;
  t: (value: string | null | undefined) => string;
};

const PublicI18nContext = createContext<PublicI18nContextValue | null>(null);

export function PublicI18nProvider({ children }: { children: ReactNode }) {
  const language: PublicLanguage = "id";
  const t = useCallback((value: string | null | undefined) => value ?? "", []);
  const contextValue = useMemo(() => ({ language, t }), [language, t]);

  return <PublicI18nContext.Provider value={contextValue}>{children}</PublicI18nContext.Provider>;
}

export function usePublicI18n() {
  const context = useContext(PublicI18nContext);

  if (!context) {
    throw new Error("usePublicI18n must be used within PublicI18nProvider.");
  }

  return context;
}
