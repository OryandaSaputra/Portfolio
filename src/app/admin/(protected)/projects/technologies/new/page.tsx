import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { TechnologyForm } from "@/features/admin/projects/components/technology-form";

export default function NewTechnologyPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Projects"
        title="Add Technology"
        description="Add a technology that can be reused across portfolio projects."
      />

      <Card>
        <CardHeader>
          <CardTitle>Technology Details</CardTitle>
        </CardHeader>

        <CardContent>
          <TechnologyForm
            mode="create"
            defaultValues={{
              name: "",
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
