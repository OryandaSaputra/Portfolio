import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { ProjectForm } from "@/features/admin/projects/components/project-form";

export default function NewProjectPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Proyek"
        title="Tambah proyek"
        description="Tambahkan informasi proyek dan isi detail proyek. Teknologi dapat ditambahkan setelah proyek dibuat."
      />

      <Card>
        <CardHeader>
          <CardTitle>Detail proyek</CardTitle>
        </CardHeader>

        <CardContent>
          <ProjectForm
            mode="create"
            defaultValues={{
              name: "",
              slug: "",
              projectType: "",
              organization: "",
              shortDescription: "",
              fullDescription: "",
              background: "",
              problem: "",
              solution: "",
              role: "",
              keyFeaturesText: "",
              challenges: "",
              learning: "",
              repositoryUrl: "",
              liveUrl: "",
              documentationUrl: "",
              startDate: "",
              endDate: "",
              status: "draft",
              caseStudyVisibility: "public",
              isFeatured: false,
              displayOrder: 0,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
