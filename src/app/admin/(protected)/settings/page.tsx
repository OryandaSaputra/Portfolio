import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { SiteSettingsForm } from "@/features/admin/landing-page/components/site-settings-form";
import { getAdminSiteSettings } from "@/features/admin/landing-page/queries";

export default async function AdminSiteSettingsPage() {
  const settings = await getAdminSiteSettings();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Sistem"
        title="Pengaturan Website"
        description="Kelola identitas website dan metadata SEO yang digunakan pada halaman utama."
      />
      <SiteSettingsForm
        defaultValues={{
          siteName: settings.siteName,
          siteTagline: settings.siteTagline,
          defaultSeoTitle: settings.defaultSeoTitle,
          defaultSeoDescription: settings.defaultSeoDescription,
        }}
      />
    </div>
  );
}
