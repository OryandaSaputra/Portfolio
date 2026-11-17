"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Save } from "lucide-react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { saveLandingPageContentAction } from "@/features/admin/landing-page/actions";
import {
  landingPageContentSchema,
  type LandingPageContentFormValues,
} from "@/features/admin/landing-page/validation";

type LandingPageFormProps = {
  defaultValues: LandingPageContentFormValues;
};

export function LandingPageForm({ defaultValues }: LandingPageFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LandingPageContentFormValues>({
    resolver: zodResolver(landingPageContentSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result = await saveLandingPageContentAction(values);

      if (!result.ok) {
        notifyError("Failed to save content", result.message);
        return;
      }

      notifySuccess("Landing page content updated", result.message);
    },
    () => {
      notifyWarning(
        "Review the form",
        "Complete or correct the highlighted fields before saving your changes.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Hero & Primary Actions</CardTitle>
          <CardDescription>
            Configure the professional headline, introduction, and button copy shown in the homepage hero. Manage the
            name, professional title, photo, and longer biography in the Profile and Media sections.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <Field
              label="Hero Headline"
              htmlFor="hero-headline"
              error={errors.hero?.headline?.message}
              hint="The main professional statement displayed below your name."
            >
              <Input id="hero-headline" {...register("hero.headline")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Hero Introduction"
              htmlFor="hero-introduction"
              error={errors.hero?.introduction?.message}
              hint="Keep this concise. Explain the type of solutions you build and the value they support."
            >
              <Textarea
                id="hero-introduction"
                rows={3}
                {...register("hero.introduction")}
              />
            </Field>
          </div>
          <Field
            label="Primary Button Label"
            htmlFor="hero-primary-label"
            error={errors.hero?.primaryCtaLabel?.message}
          >
            <Input id="hero-primary-label" {...register("hero.primaryCtaLabel")} />
          </Field>
          <Field
            label="Primary Button Destination"
            htmlFor="hero-primary-href"
            error={errors.hero?.primaryCtaHref?.message}
            hint="Example: #projects, #contact, /projects, or https://example.com"
          >
            <Input id="hero-primary-href" {...register("hero.primaryCtaHref")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Primary Button Description"
              htmlFor="hero-primary-description"
              error={errors.hero?.primaryCtaDescription?.message}
            >
              <Textarea
                id="hero-primary-description"
                rows={2}
                {...register("hero.primaryCtaDescription")}
              />
            </Field>
          </div>
          <Field
            label="Résumé Button Label"
            htmlFor="hero-cv-label"
            error={errors.hero?.cvCtaLabel?.message}
          >
            <Input id="hero-cv-label" {...register("hero.cvCtaLabel")} />
          </Field>
          <Field
            label="Email Button Label"
            htmlFor="hero-email-label"
            error={errors.hero?.emailCtaLabel?.message}
          >
            <Input id="hero-email-label" {...register("hero.emailCtaLabel")} />
          </Field>
          <Field
            label="Résumé Button Description"
            htmlFor="hero-cv-description"
            error={errors.hero?.cvCtaDescription?.message}
          >
            <Textarea id="hero-cv-description" rows={2} {...register("hero.cvCtaDescription")} />
          </Field>
          <Field
            label="Email Button Description"
            htmlFor="hero-email-description"
            error={errors.hero?.emailCtaDescription?.message}
          >
            <Textarea
              id="hero-email-description"
              rows={2}
              {...register("hero.emailCtaDescription")}
            />
          </Field>
          <Field
            label="Profile Photo Focus Label"
            htmlFor="hero-focus-label"
            error={errors.hero?.focusLabel?.message}
          >
            <Input id="hero-focus-label" {...register("hero.focusLabel")} />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Landing Page Section Order</CardTitle>
          <CardDescription>
            Set the order of each section after the hero. Use numbers 1 through 7, and make sure
            each number is used only once.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field
              label="Projects Order"
              htmlFor="order-projects"
              error={errors.sectionOrder?.projects?.message}
            >
              <Input
                id="order-projects"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.projects", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="About Section Order"
              htmlFor="order-about"
              error={errors.sectionOrder?.about?.message}
            >
              <Input
                id="order-about"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.about", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="Experience Section Order"
              htmlFor="order-experience"
              error={errors.sectionOrder?.experience?.message}
            >
              <Input
                id="order-experience"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.experience", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="Skills Section Order"
              htmlFor="order-skills"
              error={errors.sectionOrder?.skills?.message}
            >
              <Input
                id="order-skills"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.skills", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="Education Section Order"
              htmlFor="order-education"
              error={errors.sectionOrder?.education?.message}
            >
              <Input
                id="order-education"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.education", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="Urutan bagian Sertifikat & Sertifikasi"
              htmlFor="order-certifications"
              error={errors.sectionOrder?.certifications?.message}
            >
              <Input
                id="order-certifications"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.certifications", { valueAsNumber: true })}
              />
            </Field>
            <Field
              label="Contact Section Order"
              htmlFor="order-contact"
              error={errors.sectionOrder?.contact?.message}
            >
              <Input
                id="order-contact"
                type="number"
                min={1}
                max={7}
                {...register("sectionOrder.contact", { valueAsNumber: true })}
              />
            </Field>
          </div>
          {errors.sectionOrder?.message ? (
            <p className="mt-4 text-sm text-destructive" role="alert">
              {errors.sectionOrder.message}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <SectionCard
        title="About Me"
        description="Heading, introductory description, and link to the professional journey section."
        visible={register("about.visible")}
        visibleLabel="Show About Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Eyebrow Label" htmlFor="about-eyebrow" error={errors.about?.eyebrow?.message}>
            <Input id="about-eyebrow" {...register("about.eyebrow")} />
          </Field>
          <Field
            label="Section Index"
            htmlFor="about-index"
            error={errors.about?.index?.message}
          >
            <Input id="about-index" {...register("about.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Section title" htmlFor="about-title" error={errors.about?.title?.message}>
              <Input id="about-title" {...register("about.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Introductory description"
              htmlFor="about-description"
              error={errors.about?.description?.message}
            >
              <Textarea id="about-description" rows={3} {...register("about.description")} />
            </Field>
          </div>
          <Field
            label="Link Text"
            htmlFor="about-link-label"
            error={errors.about?.linkLabel?.message}
          >
            <Input id="about-link-label" {...register("about.linkLabel")} />
          </Field>
          <Field
            label="Link Destination"
            htmlFor="about-link-href"
            error={errors.about?.linkHref?.message}
          >
            <Input id="about-link-href" {...register("about.linkHref")} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Projects"
        description="Manage the title, description, catalog text, and empty-state message for unpublished projects."
        visible={register("projects.visible")}
        visibleLabel="Show Projects Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Eyebrow Label"
            htmlFor="projects-eyebrow"
            error={errors.projects?.eyebrow?.message}
          >
            <Input id="projects-eyebrow" {...register("projects.eyebrow")} />
          </Field>
          <Field
            label="Section Index"
            htmlFor="projects-index"
            error={errors.projects?.index?.message}
          >
            <Input id="projects-index" {...register("projects.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Section title"
              htmlFor="projects-title"
              error={errors.projects?.title?.message}
            >
              <Input id="projects-title" {...register("projects.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Section description"
              htmlFor="projects-description"
              error={errors.projects?.description?.message}
            >
              <Textarea id="projects-description" rows={3} {...register("projects.description")} />
            </Field>
          </div>
          <Field
            label="Empty-state title"
            htmlFor="projects-empty-title"
            error={errors.projects?.emptyTitle?.message}
          >
            <Input id="projects-empty-title" {...register("projects.emptyTitle")} />
          </Field>
          <Field
            label="Project Catalog Button Text"
            htmlFor="projects-all-label"
            error={errors.projects?.allProjectsLabel?.message}
          >
            <Input id="projects-all-label" {...register("projects.allProjectsLabel")} />
          </Field>
          <Field
            label="Empty-state description"
            htmlFor="projects-empty-description"
            error={errors.projects?.emptyDescription?.message}
          >
            <Textarea
              id="projects-empty-description"
              rows={3}
              {...register("projects.emptyDescription")}
            />
          </Field>
          <Field
            label="Project Catalog Button Description"
            htmlFor="projects-all-description"
            error={errors.projects?.allProjectsDescription?.message}
          >
            <Textarea
              id="projects-all-description"
              rows={3}
              {...register("projects.allProjectsDescription")}
            />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Empty project state note"
              htmlFor="projects-empty-note"
              error={errors.projects?.emptyNote?.message}
            >
              <Textarea id="projects-empty-note" rows={3} {...register("projects.emptyNote")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Experience & Organizations"
        description="Introductory text for the work and organizational experience timeline."
        visible={register("experience.visible")}
        visibleLabel="Show Experience Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Eyebrow Label"
            htmlFor="experience-eyebrow"
            error={errors.experience?.eyebrow?.message}
          >
            <Input id="experience-eyebrow" {...register("experience.eyebrow")} />
          </Field>
          <Field
            label="Section Index"
            htmlFor="experience-index"
            error={errors.experience?.index?.message}
          >
            <Input id="experience-index" {...register("experience.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Section title"
              htmlFor="experience-title"
              error={errors.experience?.title?.message}
            >
              <Input id="experience-title" {...register("experience.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Section description"
              htmlFor="experience-description"
              error={errors.experience?.description?.message}
            >
              <Textarea
                id="experience-description"
                rows={3}
                {...register("experience.description")}
              />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Skills"
        description="Introductory text for skill categories and tools."
        visible={register("skills.visible")}
        visibleLabel="Show Skills Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Eyebrow Label"
            htmlFor="skills-eyebrow"
            error={errors.skills?.eyebrow?.message}
          >
            <Input id="skills-eyebrow" {...register("skills.eyebrow")} />
          </Field>
          <Field
            label="Section Index"
            htmlFor="skills-index"
            error={errors.skills?.index?.message}
          >
            <Input id="skills-index" {...register("skills.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Section title"
              htmlFor="skills-title"
              error={errors.skills?.title?.message}
            >
              <Input id="skills-title" {...register("skills.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Section description"
              htmlFor="skills-description"
              error={errors.skills?.description?.message}
            >
              <Textarea id="skills-description" rows={3} {...register("skills.description")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Education"
        description="Heading text for the education history section."
        visible={register("education.visible")}
        visibleLabel="Show Education Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Eyebrow Label"
            htmlFor="education-eyebrow"
            error={errors.education?.eyebrow?.message}
          >
            <Input id="education-eyebrow" {...register("education.eyebrow")} />
          </Field>
          <Field
            label="Section Index"
            htmlFor="education-index"
            error={errors.education?.index?.message}
          >
            <Input id="education-index" {...register("education.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Section title"
              htmlFor="education-title"
              error={errors.education?.title?.message}
            >
              <Input id="education-title" {...register("education.title")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Sertifikat & Sertifikasi"
        description="Atur judul dan deskripsi bagian sertifikat serta sertifikasi pada website publik."
        visible={register("certifications.visible")}
        visibleLabel="Tampilkan bagian Sertifikat & Sertifikasi"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label pengantar"
            htmlFor="certifications-eyebrow"
            error={errors.certifications?.eyebrow?.message}
          >
            <Input id="certifications-eyebrow" {...register("certifications.eyebrow")} />
          </Field>
          <Field
            label="Nomor bagian"
            htmlFor="certifications-index"
            error={errors.certifications?.index?.message}
          >
            <Input id="certifications-index" {...register("certifications.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul bagian"
              htmlFor="certifications-title"
              error={errors.certifications?.title?.message}
            >
              <Input id="certifications-title" {...register("certifications.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi bagian"
              htmlFor="certifications-description"
              error={errors.certifications?.description?.message}
            >
              <Textarea
                id="certifications-description"
                rows={3}
                {...register("certifications.description")}
              />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Contact"
        description="Configure the contact call to action near the bottom of the page."
        visible={register("contact.visible")}
        visibleLabel="Show Contact Section"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Eyebrow Label"
            htmlFor="contact-eyebrow"
            error={errors.contact?.eyebrow?.message}
          >
            <Input id="contact-eyebrow" {...register("contact.eyebrow")} />
          </Field>
          <Field
            label="Button Label"
            htmlFor="contact-button-label"
            error={errors.contact?.buttonLabel?.message}
          >
            <Input id="contact-button-label" {...register("contact.buttonLabel")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Section title"
              htmlFor="contact-title"
              error={errors.contact?.title?.message}
            >
              <Input id="contact-title" {...register("contact.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Section description"
              htmlFor="contact-description"
              error={errors.contact?.description?.message}
            >
              <Textarea id="contact-description" rows={3} {...register("contact.description")} />
            </Field>
          </div>
          <Field
            label="Button Description"
            htmlFor="contact-button-description"
            error={errors.contact?.buttonDescription?.message}
          >
            <Textarea
              id="contact-button-description"
              rows={3}
              {...register("contact.buttonDescription")}
            />
          </Field>
          <Field
            label="Social Media Label"
            htmlFor="contact-social-label"
            error={errors.contact?.socialLabel?.message}
          >
            <Input id="contact-social-label" {...register("contact.socialLabel")} />
          </Field>
        </div>
      </SectionCard>

      <div className="sticky bottom-4 z-20 flex justify-end rounded-xl border border-border bg-background/90 p-3 shadow-lg backdrop-blur">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          {isSubmitting ? "Saving..." : "Save All Landing Page Content"}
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
  children: ReactNode;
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

type SectionCardProps = {
  title: string;
  description: string;
  visible: UseFormRegisterReturn;
  visibleLabel: string;
  children: ReactNode;
};

function SectionCard({ title, description, visible, visibleLabel, children }: SectionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <label className="mt-3 flex items-center gap-3 text-sm font-medium">
          <input type="checkbox" className="size-4 accent-primary" {...visible} />
          {visibleLabel}
        </label>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
