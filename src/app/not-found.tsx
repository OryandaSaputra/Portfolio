import { cookies } from "next/headers";

import { NotFoundContent } from "@/components/public/not-found-content";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";

export default async function NotFoundPage() {
  const cookieStore = await cookies();
  const initialLanguage = cookieStore.get("oryanda-portfolio-language")?.value === "id" ? "id" : "en";

  return (
    <PublicI18nProvider initialLanguage={initialLanguage}>
      <NotFoundContent />
    </PublicI18nProvider>
  );
}
