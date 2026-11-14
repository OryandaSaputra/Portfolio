"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createExperienceAction,
  updateExperienceAction,
} from "@/features/admin/experience/actions";
import {
  experienceFormSchema,
  type ExperienceFormValues,
} from "@/features/admin/experience/validation";

type ExperienceFormProps = {
  mode: "create" | "edit";
  experienceId?: string;
  defaultValues: ExperienceFormValues;
};

export function ExperienceForm({ mode, experienceId, defaultValues }: ExperienceFormProps) {
  const router = useRouter();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceFormSchema),
    defaultValues,
  });

  const isCurrent = useWatch({
    control,
    name: "isCurrent",
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result =
        mode === "create"
          ? await createExperienceAction(values)
          : experienceId
            ? await updateExperienceAction(experienceId, values)
            : {
                ok: false as const,
                message: "Identitas pengalaman kerja tidak ditemukan.",
              };

      if (!result.ok) {
        notifyError("Gagal menyimpan pengalaman kerja", result.message);
        return;
      }

      notifySuccess("Pengalaman kerja berhasil disimpan", result.message);

      router.push("/admin/experience");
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
    <form onSubmit={onSubmit} className="space-y-7" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Perusahaan" htmlFor="company" error={errors.company?.message}>
          <Input id="company" {...register("company")} />
        </Field>

        <Field label="Posisi atau jabatan" htmlFor="position" error={errors.position?.message}>
          <Input id="position" {...register("position")} />
        </Field>

        <Field
          label="Jenis pekerjaan"
          htmlFor="employmentType"
          error={errors.employmentType?.message}
        >
          <Input id="employmentType" placeholder="Magang" {...register("employmentType")} />
        </Field>

        <Field
          label="Lokasi"
          htmlFor="location"
          error={errors.location?.message}
          hint="Opsional. Kosongkan jika informasi tersebut tidak tercantum pada sumber."
        >
          <Input id="location" {...register("location")} />
        </Field>

        <Field label="Tanggal mulai" htmlFor="startDate" error={errors.startDate?.message}>
          <Input id="startDate" type="date" {...register("startDate")} />
        </Field>

        <Field label="Tanggal selesai" htmlFor="endDate" error={errors.endDate?.message}>
          <Input id="endDate" type="date" disabled={isCurrent} {...register("endDate")} />
        </Field>

        <div className="md:col-span-2">
          <label className="flex items-start gap-3 rounded-xl border border-border p-4">
            <input
              type="checkbox"
              className="mt-1 size-4 accent-primary"
              {...register("isCurrent")}
            />

            <span>
              <span className="block text-sm font-medium">Pengalaman masih berlangsung</span>

              <span className="mt-1 block text-xs text-muted-foreground">
                Pengalaman yang masih berlangsung tidak boleh memiliki tanggal selesai.
              </span>
            </span>
          </label>
        </div>

        <div className="md:col-span-2">
          <Field label="Deskripsi" htmlFor="description" error={errors.description?.message}>
            <Textarea id="description" rows={5} {...register("description")} />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field
            label="Tanggung jawab"
            htmlFor="responsibilitiesText"
            error={errors.responsibilitiesText?.message}
            hint="Masukkan satu tanggung jawab pada setiap baris."
          >
            <Textarea id="responsibilitiesText" rows={7} {...register("responsibilitiesText")} />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field
            label="Teknologi"
            htmlFor="technologiesText"
            error={errors.technologiesText?.message}
            hint="Masukkan satu teknologi pada setiap baris."
          >
            <Textarea id="technologiesText" rows={6} {...register("technologiesText")} />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field
            label="Pencapaian"
            htmlFor="achievementsText"
            error={errors.achievementsText?.message}
            hint="Opsional. Jangan menambahkan angka atau pencapaian yang tidak didukung sumber informasi."
          >
            <Textarea id="achievementsText" rows={5} {...register("achievementsText")} />
          </Field>
        </div>

        <Field label="Urutan tampilan" htmlFor="displayOrder" error={errors.displayOrder?.message}>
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
          <input type="checkbox" className="size-4 accent-primary" {...register("isVisible")} />

          <span className="text-sm font-medium">Tampilkan pada halaman publik</span>
        </label>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <Button asChild variant="outline">
          <Link href="/admin/experience">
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

          {isSubmitting ? "Menyimpan..." : "Simpan pengalaman kerja"}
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
