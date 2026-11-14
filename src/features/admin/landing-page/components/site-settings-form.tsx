"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { saveSiteSettingsAction } from "@/features/admin/landing-page/actions";
import {
  siteSettingsFormSchema,
  type SiteSettingsFormValues,
} from "@/features/admin/landing-page/validation";

type SiteSettingsFormProps = {
  defaultValues: SiteSettingsFormValues;
};

export function SiteSettingsForm({ defaultValues }: SiteSettingsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsFormSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(
    async (values) => {
      const result = await saveSiteSettingsAction(values);

      if (!result.ok) {
        notifyError("Gagal menyimpan pengaturan", result.message);
        return;
      }

      notifySuccess("Pengaturan berhasil disimpan", result.message);
    },
    () => {
      notifyWarning(
        "Periksa kembali formulir",
        "Perbaiki kolom yang ditandai sebelum menyimpan perubahan.",
      );
    },
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Identitas website</CardTitle>
          <CardDescription>
            Informasi ini digunakan pada header, footer, dan identitas website. Antarmuka saat ini
            menggunakan Bahasa Indonesia.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <Field label="Nama website" htmlFor="site-name" error={errors.siteName?.message}>
            <Input id="site-name" {...register("siteName")} />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Tagline website"
              htmlFor="site-tagline"
              error={errors.siteTagline?.message}
              hint="Ditampilkan pada bagian footer website."
            >
              <Textarea id="site-tagline" rows={2} {...register("siteTagline")} />
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Optimasi mesin pencari (SEO)</CardTitle>
          <CardDescription>
            Judul dan deskripsi ini menjadi metadata halaman utama saat website dibagikan atau
            ditemukan melalui mesin pencari.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field
            label="Judul SEO"
            htmlFor="seo-title"
            error={errors.defaultSeoTitle?.message}
            hint="Disarankan sekitar 50–60 karakter."
          >
            <Input id="seo-title" {...register("defaultSeoTitle")} />
          </Field>
          <Field
            label="Deskripsi SEO"
            htmlFor="seo-description"
            error={errors.defaultSeoDescription?.message}
            hint="Disarankan sekitar 140–160 karakter. Jelaskan keahlian utama dan nilai portofolio."
          >
            <Textarea id="seo-description" rows={4} {...register("defaultSeoDescription")} />
          </Field>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          {isSubmitting ? "Menyimpan..." : "Simpan pengaturan website"}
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
