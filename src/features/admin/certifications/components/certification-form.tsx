"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createCertificationAction,
  updateCertificationAction,
} from "@/features/admin/certifications/actions";
import {
  certificationFormSchema,
  type CertificationFormValues,
} from "@/features/admin/certifications/validation";

type CertificationFormProps = {
  mode: "create" | "edit";
  certificationId?: string;
  defaultValues: CertificationFormValues;
};

export function CertificationForm({
  mode,
  certificationId,
  defaultValues,
}: CertificationFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CertificationFormValues>({
    resolver: zodResolver(certificationFormSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result =
        mode === "create"
          ? await createCertificationAction(values)
          : certificationId
            ? await updateCertificationAction(certificationId, values)
            : {
                ok: false as const,
                message: "Identitas sertifikasi tidak ditemukan.",
              };

      if (!result.ok) {
        notifyError("Gagal menyimpan sertifikasi", result.message);
        return;
      }

      notifySuccess("Sertifikasi berhasil disimpan", result.message);

      router.push("/admin/certifications");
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
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="name">Nama sertifikasi</Label>

          <Input id="name" {...register("name")} />

          {errors.name?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="issuer">Lembaga penerbit</Label>

          <Input id="issuer" {...register("issuer")} />

          {errors.issuer?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.issuer.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="issueDate">Tanggal terbit</Label>

          <Input id="issueDate" type="date" {...register("issueDate")} />

          <p className="text-xs text-muted-foreground">
            Opsional. Kosongkan jika tanggal terbit tidak tercantum pada sumber.
          </p>

          {errors.issueDate?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.issueDate.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="expirationDate">Tanggal kedaluwarsa</Label>

          <Input id="expirationDate" type="date" {...register("expirationDate")} />

          <p className="text-xs text-muted-foreground">
            Opsional. Kosongkan jika tanggal kedaluwarsa tidak tercantum pada sumber.
          </p>

          {errors.expirationDate?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.expirationDate.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="credentialId">ID sertifikat</Label>

          <Input id="credentialId" {...register("credentialId")} />

          {errors.credentialId?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.credentialId.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="credentialUrl">Tautan sertifikat</Label>

          <Input
            id="credentialUrl"
            type="url"
            placeholder="https://..."
            {...register("credentialUrl")}
          />

          {errors.credentialUrl?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.credentialUrl.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="displayOrder">Urutan tampilan</Label>

          <Input
            id="displayOrder"
            type="number"
            min={0}
            {...register("displayOrder", {
              valueAsNumber: true,
            })}
          />

          {errors.displayOrder?.message ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.displayOrder.message}
            </p>
          ) : null}
        </div>

        <label className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 md:self-end">
          <input type="checkbox" className="size-4 accent-primary" {...register("isVisible")} />

          <span className="text-sm font-medium">Tampilkan pada halaman publik</span>
        </label>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <Button asChild variant="outline">
          <Link href="/admin/certifications">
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

          {isSubmitting ? "Menyimpan..." : "Simpan sertifikasi"}
        </Button>
      </div>
    </form>
  );
}
