import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { OrganizationForm } from "@/features/admin/organization/components/organization-form";

export default function NewOrganizationPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Organization"
        title="Add Organization Experience"
        description="Add organizational or leadership experience."
      />
      <Card>
        <CardHeader>
          <CardTitle>Organization Details</CardTitle>
        </CardHeader>
        <CardContent>
          <OrganizationForm
            mode="create"
            defaultValues={{
              organization: "",
              position: "",
              startDate: "",
              endDate: "",
              isCurrent: false,
              description: "",
              responsibilitiesText: "",
              displayOrder: 0,
              isVisible: true,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
