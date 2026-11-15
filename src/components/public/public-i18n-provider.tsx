"use client";

import { createContext, useContext, type ReactNode } from "react";

import {
  translatePortfolioText,
  type PublicLanguage,
} from "@/features/public/i18n/translations";

type PublicI18nContextValue = {
  language: PublicLanguage;
  t: (value: string | null | undefined) => string;
};

const PublicI18nContext = createContext<PublicI18nContextValue | null>(null);

const INDONESIAN_I18N_VALUE: PublicI18nContextValue = {
  language: "id",
  t: (value) => translatePortfolioText(value, "id"),
};

type PublicI18nProviderProps = {
  children: ReactNode;
};

export function PublicI18nProvider({ children }: PublicI18nProviderProps) {
  return (
    <PublicI18nContext.Provider value={INDONESIAN_I18N_VALUE}>
      <div className="public-language-root" data-language="id">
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