import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { TechnologyForm } from "@/features/admin/projects/components/technology-form";

export default function NewTechnologyPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Proyek"
        title="Tambah teknologi"
        description="Tambahkan teknologi yang dapat digunakan pada daftar teknologi proyek."
      />

      <Card>
        <CardHeader>
          <CardTitle>Detail teknologi</CardTitle>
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
