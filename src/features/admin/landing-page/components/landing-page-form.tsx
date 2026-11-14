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
        notifyError("Gagal menyimpan konten", result.message);
        return;
      }

      notifySuccess("Konten landing page diperbarui", result.message);
    },
    () => {
      notifyWarning(
        "Periksa kembali formulir",
        "Lengkapi atau perbaiki kolom yang ditandai sebelum menyimpan perubahan.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Hero dan tombol pembuka</CardTitle>
          <CardDescription>
            Atur teks tombol dan keterangan yang tampil di bagian pertama halaman utama. Nama,
            jabatan, foto, dan perkenalan tetap dikelola dari menu Profil dan Media.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label tombol utama"
            htmlFor="hero-primary-label"
            error={errors.hero?.primaryCtaLabel?.message}
          >
            <Input id="hero-primary-label" {...register("hero.primaryCtaLabel")} />
          </Field>
          <Field
            label="Tujuan tombol utama"
            htmlFor="hero-primary-href"
            error={errors.hero?.primaryCtaHref?.message}
            hint="Contoh: #projects, #contact, /projects, atau https://contoh.com"
          >
            <Input id="hero-primary-href" {...register("hero.primaryCtaHref")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Keterangan tombol utama"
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
            label="Label tombol CV"
            htmlFor="hero-cv-label"
            error={errors.hero?.cvCtaLabel?.message}
          >
            <Input id="hero-cv-label" {...register("hero.cvCtaLabel")} />
          </Field>
          <Field
            label="Label tombol email"
            htmlFor="hero-email-label"
            error={errors.hero?.emailCtaLabel?.message}
          >
            <Input id="hero-email-label" {...register("hero.emailCtaLabel")} />
          </Field>
          <Field
            label="Keterangan tombol CV"
            htmlFor="hero-cv-description"
            error={errors.hero?.cvCtaDescription?.message}
          >
            <Textarea id="hero-cv-description" rows={2} {...register("hero.cvCtaDescription")} />
          </Field>
          <Field
            label="Keterangan tombol email"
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
            label="Label fokus pada foto profil"
            htmlFor="hero-focus-label"
            error={errors.hero?.focusLabel?.message}
          >
            <Input id="hero-focus-label" {...register("hero.focusLabel")} />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Urutan section landing page</CardTitle>
          <CardDescription>
            Tentukan posisi setiap bagian setelah Hero. Gunakan angka 1 sampai 7 dan pastikan setiap
            angka hanya dipakai satu kali.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field
              label="Urutan Proyek"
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
              label="Urutan Tentang Saya"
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
              label="Urutan Pengalaman"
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
              label="Urutan Keahlian"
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
              label="Urutan Pendidikan"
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
              label="Urutan Sertifikasi"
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
              label="Urutan Kontak"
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
        title="Tentang Saya"
        description="Judul, deskripsi pengantar, dan tautan menuju bagian perjalanan profesional."
        visible={register("about.visible")}
        visibleLabel="Tampilkan section Tentang Saya"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Label kecil" htmlFor="about-eyebrow" error={errors.about?.eyebrow?.message}>
            <Input id="about-eyebrow" {...register("about.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="about-index"
            error={errors.about?.index?.message}
          >
            <Input id="about-index" {...register("about.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Judul section" htmlFor="about-title" error={errors.about?.title?.message}>
              <Input id="about-title" {...register("about.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi pengantar"
              htmlFor="about-description"
              error={errors.about?.description?.message}
            >
              <Textarea id="about-description" rows={3} {...register("about.description")} />
            </Field>
          </div>
          <Field
            label="Teks tautan"
            htmlFor="about-link-label"
            error={errors.about?.linkLabel?.message}
          >
            <Input id="about-link-label" {...register("about.linkLabel")} />
          </Field>
          <Field
            label="Tujuan tautan"
            htmlFor="about-link-href"
            error={errors.about?.linkHref?.message}
          >
            <Input id="about-link-href" {...register("about.linkHref")} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Proyek"
        description="Kontrol judul, deskripsi, teks katalog, dan pesan saat belum ada proyek terbit."
        visible={register("projects.visible")}
        visibleLabel="Tampilkan section Proyek"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="projects-eyebrow"
            error={errors.projects?.eyebrow?.message}
          >
            <Input id="projects-eyebrow" {...register("projects.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="projects-index"
            error={errors.projects?.index?.message}
          >
            <Input id="projects-index" {...register("projects.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="projects-title"
              error={errors.projects?.title?.message}
            >
              <Input id="projects-title" {...register("projects.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi section"
              htmlFor="projects-description"
              error={errors.projects?.description?.message}
            >
              <Textarea id="projects-description" rows={3} {...register("projects.description")} />
            </Field>
          </div>
          <Field
            label="Judul saat belum ada proyek"
            htmlFor="projects-empty-title"
            error={errors.projects?.emptyTitle?.message}
          >
            <Input id="projects-empty-title" {...register("projects.emptyTitle")} />
          </Field>
          <Field
            label="Teks tombol katalog"
            htmlFor="projects-all-label"
            error={errors.projects?.allProjectsLabel?.message}
          >
            <Input id="projects-all-label" {...register("projects.allProjectsLabel")} />
          </Field>
          <Field
            label="Deskripsi saat belum ada proyek"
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
            label="Keterangan tombol katalog"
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
              label="Catatan status proyek kosong"
              htmlFor="projects-empty-note"
              error={errors.projects?.emptyNote?.message}
            >
              <Textarea id="projects-empty-note" rows={3} {...register("projects.emptyNote")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Pengalaman dan Organisasi"
        description="Teks pengantar untuk linimasa pengalaman kerja dan organisasi."
        visible={register("experience.visible")}
        visibleLabel="Tampilkan section Pengalaman"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="experience-eyebrow"
            error={errors.experience?.eyebrow?.message}
          >
            <Input id="experience-eyebrow" {...register("experience.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="experience-index"
            error={errors.experience?.index?.message}
          >
            <Input id="experience-index" {...register("experience.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="experience-title"
              error={errors.experience?.title?.message}
            >
              <Input id="experience-title" {...register("experience.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi section"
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
        title="Keahlian"
        description="Teks pengantar untuk daftar kategori keahlian dan perangkat."
        visible={register("skills.visible")}
        visibleLabel="Tampilkan section Keahlian"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="skills-eyebrow"
            error={errors.skills?.eyebrow?.message}
          >
            <Input id="skills-eyebrow" {...register("skills.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="skills-index"
            error={errors.skills?.index?.message}
          >
            <Input id="skills-index" {...register("skills.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="skills-title"
              error={errors.skills?.title?.message}
            >
              <Input id="skills-title" {...register("skills.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi section"
              htmlFor="skills-description"
              error={errors.skills?.description?.message}
            >
              <Textarea id="skills-description" rows={3} {...register("skills.description")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Pendidikan"
        description="Teks judul bagian riwayat pendidikan."
        visible={register("education.visible")}
        visibleLabel="Tampilkan section Pendidikan"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="education-eyebrow"
            error={errors.education?.eyebrow?.message}
          >
            <Input id="education-eyebrow" {...register("education.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="education-index"
            error={errors.education?.index?.message}
          >
            <Input id="education-index" {...register("education.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="education-title"
              error={errors.education?.title?.message}
            >
              <Input id="education-title" {...register("education.title")} />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Sertifikasi"
        description="Teks judul dan deskripsi bagian sertifikasi profesional."
        visible={register("certifications.visible")}
        visibleLabel="Tampilkan section Sertifikasi"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="certifications-eyebrow"
            error={errors.certifications?.eyebrow?.message}
          >
            <Input id="certifications-eyebrow" {...register("certifications.eyebrow")} />
          </Field>
          <Field
            label="Nomor/index section"
            htmlFor="certifications-index"
            error={errors.certifications?.index?.message}
          >
            <Input id="certifications-index" {...register("certifications.index")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="certifications-title"
              error={errors.certifications?.title?.message}
            >
              <Input id="certifications-title" {...register("certifications.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi section"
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
        title="Kontak"
        description="Atur ajakan berkomunikasi yang tampil menjelang akhir halaman."
        visible={register("contact.visible")}
        visibleLabel="Tampilkan section Kontak"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Label kecil"
            htmlFor="contact-eyebrow"
            error={errors.contact?.eyebrow?.message}
          >
            <Input id="contact-eyebrow" {...register("contact.eyebrow")} />
          </Field>
          <Field
            label="Label tombol"
            htmlFor="contact-button-label"
            error={errors.contact?.buttonLabel?.message}
          >
            <Input id="contact-button-label" {...register("contact.buttonLabel")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Judul section"
              htmlFor="contact-title"
              error={errors.contact?.title?.message}
            >
              <Input id="contact-title" {...register("contact.title")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Deskripsi section"
              htmlFor="contact-description"
              error={errors.contact?.description?.message}
            >
              <Textarea id="contact-description" rows={3} {...register("contact.description")} />
            </Field>
          </div>
          <Field
            label="Keterangan tombol"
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
            label="Label media sosial"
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
          {isSubmitting ? "Menyimpan..." : "Simpan seluruh konten landing page"}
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
