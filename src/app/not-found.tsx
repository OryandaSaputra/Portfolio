import { NotFoundContent } from "@/components/public/not-found-content";
import { PublicI18nProvider } from "@/components/public/public-i18n-provider";

export default function NotFoundPage() {
  return (
    <PublicI18nProvider>
      <NotFoundContent />
    </PublicI18nProvider>
  );
}
