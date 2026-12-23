import {
  Award,
  BriefcaseBusiness,
  CircleCheck,
  CircleDashed,
  FileUp,
  FolderKanban,
  PencilLine,
  Plus,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { DashboardQuickAction } from "@/features/admin/components/dashboard-quick-action";
import { DashboardStatCard } from "@/features/admin/components/dashboard-stat-card";
import { getAdminDashboardSummary } from "@/features/admin/dashboard/queries";

export default async function AdminDashboardPage() {
  const summary = await getAdminDashboardSummary();

  const readinessItems = [
    {
      label: "Professional Profile",
      ready: summary.profileConfigured,
      detail: summary.profileConfigured
        ? "Profile information is available and can be edited."
        : "Profile information has not been added yet.",
    },
    {
      label: "Professional Experience",
      ready: summary.totalExperiences > 0,
      detail:
        summary.totalExperiences > 0
          ? `${summary.totalExperiences} work experience records available.`
          : "No work experience records yet.",
    },
    {
      label: "Skills",
      ready: summary.totalSkills > 0,
      detail:
        summary.totalSkills > 0
          ? `${summary.totalSkills} skills available for editing.`
          : "No skills have been added yet.",
    },
    {
      label: "Organizations",
      ready: summary.totalOrganizations > 0,
      detail:
        summary.totalOrganizations > 0
          ? `${summary.totalOrganizations} organization experience records available.`
          : "No organization experience records yet.",
    },
    {
      label: "Published Projects",
      ready: summary.publishedProjects > 0,
      detail:
        summary.publishedProjects > 0
          ? `${summary.publishedProjects} projects published.`
          : "No projects have been published yet.",
    },
    {
      label: "Sertifikat & Sertifikasi",
      ready: summary.totalCertifications > 0,
      detail:
        summary.totalCertifications > 0
          ? `${summary.totalCertifications} sertifikat/sertifikasi siap dikelola.`
          : "Belum ada sertifikat atau sertifikasi yang ditambahkan.",
    },
  ];

  return (
    <div className="space-y-10">
      <AdminPageHeader
        eyebrow="Portfolio Overview"
        title="Dashboard"
        description="Review portfolio completeness and manage the professional information stored in the system."
        actions={
          <Badge variant="success">
            <CircleCheck className="size-3.5" aria-hidden="true" />
            Protected Admin Dashboard
          </Badge>
        }
      />

      <section aria-labelledby="dashboard-summary-heading" className="space-y-5">
        <div>
          <h2
            id="dashboard-summary-heading"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Content Overview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Records currently stored in Neon PostgreSQL.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <DashboardStatCard
            label="Projects"
            value={summary.totalProjects}
            description={`${summary.publishedProjects} published`}
            icon={FolderKanban}
          />
          <DashboardStatCard
            label="Experience"
            value={summary.totalExperiences}
            description="Professional experience records"
            icon={BriefcaseBusiness}
          />
          <DashboardStatCard
            label="Skills"
            value={summary.totalSkills}
            description="Technical skill records"
            icon={Sparkles}
          />
          <DashboardStatCard
            label="Sertifikat & Sertifikasi"
            value={summary.totalCertifications}
            description="Dokumen sertifikat dan sertifikasi"
            icon={Award}
          />
          <DashboardStatCard
            label="Organizations"
            value={summary.totalOrganizations}
            description="Organization and leadership experience records"
            icon={UsersRound}
          />
          <DashboardStatCard
            label="Profile"
            value={summary.profileConfigured ? "Configured" : "Not configured"}
            description="Primary professional profile"
            icon={UserRound}
          />
        </div>
      </section>

      <Separator />

      <section
        aria-labelledby="content-readiness-heading"
        className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)]"
      >
        <Card>
          <CardHeader>
            <CardTitle id="content-readiness-heading">Content Readiness</CardTitle>
            <CardDescription>Portfolio data availability at a glance.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {readinessItems.map((item) => (
                <li key={item.label} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                  {item.ready ? (
                    <CircleCheck
                      className="mt-0.5 size-5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleDashed
                      className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CMS Availability</CardTitle>
            <CardDescription>
              Manage the portfolio modules that are currently available in this dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-success/25 bg-success/5 p-4">
              <p className="text-sm font-medium">Available Now</p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Profile, social links, work experience, organizations, education, skills, projects,
                technologies, media, certifications, landing page content, and website settings.
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium">Coming Next</p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The Messages inbox is not enabled yet. Public contact links currently open the
                visitor’s email application.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section aria-labelledby="quick-actions-heading" className="space-y-5">
        <div>
          <h2
            id="quick-actions-heading"
            className="font-display text-lg font-semibold tracking-tight"
          >
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Use these shortcuts to manage the most common portfolio tasks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <DashboardQuickAction
            title="Edit Profile"
            description="Manage your professional identity, introduction, location, contact details, and social media links."
            availabilityLabel="Available"
            icon={PencilLine}
            href="/admin/profile"
            actionLabel="Edit profile"
          />
          <DashboardQuickAction
            title="Add Project"
            description="Create a project with its publication status, role, solution, technologies, and supporting details."
            availabilityLabel="Available"
            icon={Plus}
            href="/admin/projects/new"
            actionLabel="Add Project"
          />
          <DashboardQuickAction
            title="Upload Résumé"
            description="Replace the résumé file available to portfolio visitors through Media Management."
            availabilityLabel="Available"
            icon={FileUp}
            href="/admin/media"
            actionLabel="Manage Résumé File"
          />
        </div>
      </section>
    </div>
  );
}
