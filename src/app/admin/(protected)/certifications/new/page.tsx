import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { CertificationForm } from "@/features/admin/certifications/components/certification-form";

export default function NewCertificationPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Konten Portofolio"
        title="Tambah Dokumen"
        description="Tambahkan sertifikat pelatihan atau sertifikasi kompetensi."
      />

      <Card>
        <CardHeader>
          <CardTitle>Informasi Dokumen</CardTitle>
        </CardHeader>

        <CardContent>
          <CertificationForm
            mode="create"
            defaultValues={{
              name: "",
              issuer: "",
              category: "",
              issueDate: "",
              expirationDate: "",
              credentialId: "",
              credentialUrl: "",
              displayOrder: 0,
              isVisible: true,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
