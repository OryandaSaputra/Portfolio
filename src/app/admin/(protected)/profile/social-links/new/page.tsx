import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { SocialLinkForm } from "@/features/admin/profile/components/social-link-form";

export default function NewSocialLinkPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Profile"
        title="Add Social Media Link"
        description="Add a professional link to display on the public portfolio."
      />
      <Card>
        <CardHeader>
          <CardTitle>Social Media Link Details</CardTitle>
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
