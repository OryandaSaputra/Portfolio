import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { LandingPageForm } from "@/features/admin/landing-page/components/landing-page-form";
import { getAdminLandingPageContent } from "@/features/admin/landing-page/queries";

export default async function AdminLandingPageContentPage() {
  const content = await getAdminLandingPageContent();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Portfolio Content"
        title="Landing Page Content"
        description="Manage the homepage introduction, headings, descriptions, buttons, and section visibility without editing code."
        actions={
          <Button asChild variant="outline">
            <Link href="/" target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" aria-hidden="true" />
              Lihat website
            </Link>
          </Button>
        }
      />
      <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm leading-6 text-muted-foreground">
        Changes will appear on the public website after saving. Profile, experience,
        projects, education, skills, certifications, photos, and résumé files are managed in their respective sections. Disabling a section only hides it from the public website;
        
        it does not delete its data.
      </div>
      <LandingPageForm defaultValues={content} />
    </div>
  );
}
