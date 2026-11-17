"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type DefaultValues } from "react-hook-form";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createProjectAction,
  updateProjectAction,
} from "@/features/admin/projects/project-actions";
import {
  CASE_STUDY_VISIBILITY_VALUES,
  PROJECT_STATUS_VALUES,
  projectFormSchema,
  type ProjectFormValues,
} from "@/features/admin/projects/validation";
import { PROJECT_CATEGORIES, PROJECT_CATEGORY_LABELS } from "@/features/projects/categories";

type ProjectFormProps = {
  mode: "create" | "edit";
  projectId?: string;
  defaultValues: DefaultValues<ProjectFormValues>;
};

const statusLabels: Record<(typeof PROJECT_STATUS_VALUES)[number], string> = {
  draft: "Draft",
  published: "Published",
  hidden: "Hidden",
};

const visibilityLabels: Record<(typeof CASE_STUDY_VISIBILITY_VALUES)[number], string> = {
  public: "Public",
  limited: "Limited",
  private: "Private",
};

export function ProjectForm({ mode, projectId, defaultValues }: ProjectFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result =
        mode === "create"
          ? await createProjectAction(values)
          : projectId
            ? await updateProjectAction(projectId, values)
            : {
              ok: false as const,
              message: "Project ID was not found.",
            };

      if (!result.ok) {
        notifyError("Failed to save project", result.message);
        return;
      }

      notifySuccess("Project saved successfully", result.message);

      if (mode === "create") {
        router.push(`/admin/projects/${result.projectId}/edit`);
        router.refresh();
        return;
      }

      router.push("/admin/projects");

      router.refresh();
    },
    () => {
      notifyWarning(
        "Review the form",
        "Complete or correct the highlighted fields before saving your changes.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <section aria-labelledby="project-basic-heading" className="space-y-5">
        <div>
          <h2 id="project-basic-heading" className="font-display text-lg font-semibold">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Identity details and a summary displayed on the public portfolio.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Project name" htmlFor="name" error={errors.name?.message}>
            <Input id="name" {...register("name")} />
          </Field>

          <Field
            label="Slug"
            htmlFor="slug"
            error={errors.slug?.message}
            hint="Optional. Leave blank to generate a slug from the project name."
          >
            <Input id="slug" placeholder="project-name" {...register("slug")} />
          </Field>

          <Field
            label="Kategori proyek"
            htmlFor="projectCategory"
            error={errors.projectCategory?.message}
            hint="Pilih konteks pengerjaan proyek. Kategori ini akan digunakan untuk mengelompokkan proyek di website publik."
          >
            <select
              id="projectCategory"
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              {...register("projectCategory")}
            >
              <option value="">Pilih kategori proyek</option>
              {PROJECT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {PROJECT_CATEGORY_LABELS[category]}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Tipe / bidang proyek"
            htmlFor="projectType"
            error={errors.projectType?.message}
            hint="Contoh: Aplikasi Web Internal, Sistem Informasi Organisasi, atau Dashboard Analitik."
          >
            <Input id="projectType" {...register("projectType")} />
          </Field>

          <Field label="Organization" htmlFor="organization" error={errors.organization?.message}>
            <Input id="organization" {...register("organization")} />
          </Field>

          <div className="md:col-span-2">
            <Field
              label="Short Description"
              htmlFor="shortDescription"
              error={errors.shortDescription?.message}
              hint="A concise project summary displayed on project cards and listings."
            >
              <Textarea id="shortDescription" rows={4} {...register("shortDescription")} />
            </Field>
          </div>

          <div className="md:col-span-2">
            <Field
              label="Full Description"
              htmlFor="fullDescription"
              error={errors.fullDescription?.message}
            >
              <Textarea id="fullDescription" rows={7} {...register("fullDescription")} />
            </Field>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="project-case-study-heading"
        className="space-y-5 border-t border-border pt-7"
      >
        <div>
          <h2 id="project-case-study-heading" className="font-display text-lg font-semibold">
            Case Study
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Leave fields blank when supporting information is unavailable.
          </p>
        </div>

        <div className="grid gap-5">
          <Field label="Background" htmlFor="background" error={errors.background?.message}>
            <Textarea id="background" rows={6} {...register("background")} />
          </Field>

          <Field label="Problem" htmlFor="problem" error={errors.problem?.message}>
            <Textarea id="problem" rows={6} {...register("problem")} />
          </Field>

          <Field label="Solution" htmlFor="solution" error={errors.solution?.message}>
            <Textarea id="solution" rows={6} {...register("solution")} />
          </Field>

          <Field label="My Role" htmlFor="role" error={errors.role?.message}>
            <Textarea id="role" rows={4} {...register("role")} />
          </Field>

          <Field
            label="Key Features"
            htmlFor="keyFeaturesText"
            error={errors.keyFeaturesText?.message}
            hint="Enter one feature per line."
          >
            <Textarea id="keyFeaturesText" rows={8} {...register("keyFeaturesText")} />
          </Field>

          <Field
            label="Implementation Considerations"
            htmlFor="challenges"
            error={errors.challenges?.message}
            hint="Describe technical constraints, validation rules, access-control requirements, or workflow considerations."
          >
            <Textarea id="challenges" rows={6} {...register("challenges")} />
          </Field>

          <Field label="Lessons Learned" htmlFor="learning" error={errors.learning?.message}>
            <Textarea id="learning" rows={6} {...register("learning")} />
          </Field>
        </div>
      </section>

      <section
        aria-labelledby="project-links-heading"
        className="space-y-5 border-t border-border pt-7"
      >
        <div>
          <h2 id="project-links-heading" className="font-display text-lg font-semibold">
            URLs & Dates
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            All URLs and dates are optional.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Code Repository URL"
            htmlFor="repositoryUrl"
            error={errors.repositoryUrl?.message}
          >
            <Input
              id="repositoryUrl"
              type="url"
              placeholder="https://..."
              {...register("repositoryUrl")}
            />
          </Field>

          <Field label="Live project URL" htmlFor="liveUrl" error={errors.liveUrl?.message}>
            <Input id="liveUrl" type="url" placeholder="https://..." {...register("liveUrl")} />
          </Field>

          <div className="md:col-span-2">
            <Field
              label="Documentation URL"
              htmlFor="documentationUrl"
              error={errors.documentationUrl?.message}
            >
              <Input
                id="documentationUrl"
                type="url"
                placeholder="https://..."
                {...register("documentationUrl")}
              />
            </Field>
          </div>

          <Field
            label="Start Date"
            htmlFor="startDate"
            error={errors.startDate?.message}
            hint="Optional. Do not add an exact date if the source only provides a month and year."
          >
            <Input id="startDate" type="date" {...register("startDate")} />
          </Field>

          <Field label="End Date" htmlFor="endDate" error={errors.endDate?.message}>
            <Input id="endDate" type="date" {...register("endDate")} />
          </Field>
        </div>
      </section>

      <section
        aria-labelledby="project-publication-heading"
        className="space-y-5 border-t border-border pt-7"
      >
        <div>
          <h2 id="project-publication-heading" className="font-display text-lg font-semibold">
            Publication Settings
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Publication Status" htmlFor="status" error={errors.status?.message}>
            <select
              id="status"
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              {...register("status")}
            >
              {PROJECT_STATUS_VALUES.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Case study visibility"
            htmlFor="caseStudyVisibility"
            error={errors.caseStudyVisibility?.message}
          >
            <select
              id="caseStudyVisibility"
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              {...register("caseStudyVisibility")}
            >
              {CASE_STUDY_VISIBILITY_VALUES.map((visibility) => (
                <option key={visibility} value={visibility}>
                  {visibilityLabels[visibility]}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Display Order"
            htmlFor="displayOrder"
            error={errors.displayOrder?.message}
          >
            <Input
              id="displayOrder"
              type="number"
              min={0}
              {...register("displayOrder", {
                valueAsNumber: true,
              })}
            />
          </Field>

          <label className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 md:self-end">
            <input type="checkbox" className="size-4 accent-primary" {...register("isFeatured")} />

            <span>
              <span className="block text-sm font-medium">Featured Project</span>

              <span className="mt-1 block text-xs text-muted-foreground">
                This flag only prioritizes the project on the homepage. Other projects
                marked Published will still be displayed.
              </span>
            </span>
          </label>
        </div>

        <Alert>
          <AlertTitle>
            Publication status and case study visibility are two separate settings.
          </AlertTitle>

          <AlertDescription>
            Published status allows a project to appear on the public website. Visibility settings
            determine whether visitors can open the project case study. The Featured flag only changes
            the project’s priority on the homepage.
          </AlertDescription>
        </Alert>
      </section>

      <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-7">
        <Button asChild variant="outline">
          <Link href="/admin/projects">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Cancel
          </Link>
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}

          {isSubmitting ? "Saving..." : "Save Project"}
        </Button>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
};

function Field({ label, htmlFor, error, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>

      {children}

      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}