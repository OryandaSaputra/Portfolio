"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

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

type ProjectFormProps = {
  mode: "create" | "edit";
  projectId?: string;
  defaultValues: ProjectFormValues;
};

const statusLabels: Record<(typeof PROJECT_STATUS_VALUES)[number], string> = {
  draft: "Draf",
  published: "Terbit",
  hidden: "Disembunyikan",
};

const visibilityLabels: Record<(typeof CASE_STUDY_VISIBILITY_VALUES)[number], string> = {
  public: "Publik",
  limited: "Terbatas",
  private: "Pribadi",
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
                message: "Identitas proyek tidak ditemukan.",
              };

      if (!result.ok) {
        notifyError("Gagal menyimpan proyek", result.message);
        return;
      }

      notifySuccess("Proyek berhasil disimpan", result.message);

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
        "Periksa kembali formulir",
        "Lengkapi atau perbaiki bagian yang ditandai sebelum menyimpan perubahan.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <section aria-labelledby="project-basic-heading" className="space-y-5">
        <div>
          <h2 id="project-basic-heading" className="font-display text-lg font-semibold">
            Informasi Dasar
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Informasi identitas dan ringkasan yang akan ditampilkan pada portofolio publik.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Nama proyek" htmlFor="name" error={errors.name?.message}>
            <Input id="name" {...register("name")} />
          </Field>

          <Field
            label="Alamat singkat"
            htmlFor="slug"
            error={errors.slug?.message}
            hint="Opsional. Kosongkan untuk membuat alamat singkat secara otomatis dari nama proyek."
          >
            <Input id="slug" placeholder="nama-proyek" {...register("slug")} />
          </Field>

          <Field
            label="Jenis proyek"
            htmlFor="projectType"
            error={errors.projectType?.message}
            hint="Opsional. Isi jenis proyek hanya jika informasinya sesuai."
          >
            <Input id="projectType" {...register("projectType")} />
          </Field>

          <Field label="Organisasi" htmlFor="organization" error={errors.organization?.message}>
            <Input id="organization" {...register("organization")} />
          </Field>

          <div className="md:col-span-2">
            <Field
              label="Deskripsi singkat"
              htmlFor="shortDescription"
              error={errors.shortDescription?.message}
              hint="Ringkasan singkat proyek yang ditampilkan pada kartu dan daftar proyek."
            >
              <Textarea id="shortDescription" rows={4} {...register("shortDescription")} />
            </Field>
          </div>

          <div className="md:col-span-2">
            <Field
              label="Deskripsi lengkap"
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
            Studi kasus
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Kosongkan bagian yang belum memiliki informasi pendukung.
          </p>
        </div>

        <div className="grid gap-5">
          <Field label="Latar belakang" htmlFor="background" error={errors.background?.message}>
            <Textarea id="background" rows={6} {...register("background")} />
          </Field>

          <Field label="Permasalahan" htmlFor="problem" error={errors.problem?.message}>
            <Textarea id="problem" rows={6} {...register("problem")} />
          </Field>

          <Field label="Solusi" htmlFor="solution" error={errors.solution?.message}>
            <Textarea id="solution" rows={6} {...register("solution")} />
          </Field>

          <Field label="Peran saya" htmlFor="role" error={errors.role?.message}>
            <Textarea id="role" rows={4} {...register("role")} />
          </Field>

          <Field
            label="Fitur utama"
            htmlFor="keyFeaturesText"
            error={errors.keyFeaturesText?.message}
            hint="Masukkan satu fitur pada setiap baris."
          >
            <Textarea id="keyFeaturesText" rows={8} {...register("keyFeaturesText")} />
          </Field>

          <Field label="Tantangan" htmlFor="challenges" error={errors.challenges?.message}>
            <Textarea id="challenges" rows={6} {...register("challenges")} />
          </Field>

          <Field label="Pembelajaran" htmlFor="learning" error={errors.learning?.message}>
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
            Tautan dan tanggal
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Semua tautan dan tanggal bersifat opsional.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Tautan repositori kode"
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

          <Field label="Tautan proyek aktif" htmlFor="liveUrl" error={errors.liveUrl?.message}>
            <Input id="liveUrl" type="url" placeholder="https://..." {...register("liveUrl")} />
          </Field>

          <div className="md:col-span-2">
            <Field
              label="Tautan dokumentasi"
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
            label="Tanggal mulai"
            htmlFor="startDate"
            error={errors.startDate?.message}
            hint="Opsional. Jangan menambahkan tanggal pasti jika sumber hanya mencantumkan bulan dan tahun."
          >
            <Input id="startDate" type="date" {...register("startDate")} />
          </Field>

          <Field label="Tanggal selesai" htmlFor="endDate" error={errors.endDate?.message}>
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
            Pengaturan publikasi
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Status publikasi" htmlFor="status" error={errors.status?.message}>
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
            label="Visibilitas detail proyek"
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
            label="Urutan tampilan"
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
              <span className="block text-sm font-medium">Proyek unggulan</span>

              <span className="mt-1 block text-xs text-muted-foreground">
                Penanda ini hanya memprioritaskan urutan proyek pada halaman utama. Proyek lain yang
                berstatus Terbit tetap akan ditampilkan.
              </span>
            </span>
          </label>
        </div>

        <Alert>
          <AlertTitle>
            Status publikasi dan visibilitas detail proyek merupakan dua pengaturan berbeda
          </AlertTitle>

          <AlertDescription>
            Status Terbit membuat proyek dapat tampil pada halaman publik. Pengaturan visibilitas
            menentukan apakah detail proyek dapat dibuka pengunjung. Pilihan Unggulan hanya mengatur
            prioritas urutan proyek pada halaman utama.
          </AlertDescription>
        </Alert>
      </section>

      <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-7">
        <Button asChild variant="outline">
          <Link href="/admin/projects">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Batal
          </Link>
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}

          {isSubmitting ? "Menyimpan..." : "Simpan proyek"}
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
