import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { SocialLinkForm } from "@/features/admin/profile/components/social-link-form";

export default function NewSocialLinkPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Profil"
        title="Tambah tautan media sosial"
        description="Tambahkan tautan profesional yang akan ditampilkan pada portofolio publik."
      />
      <Card>
        <CardHeader>
          <CardTitle>Detail tautan media sosial</CardTitle>
        </CardHeader>
        <CardContent>
          <SocialLinkForm
            mode="create"
            defaultValues={{ platform: "", label: "", url: "", displayOrder: 0, isVisible: true }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
