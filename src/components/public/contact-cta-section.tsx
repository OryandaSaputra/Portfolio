"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { usePublicI18n } from "@/components/public/public-i18n-provider";
import {
  buildGuidedMessagePreview,
  CONTACT_PURPOSE_OPTIONS,
  getContactPurposeMeta,
  type ContactPurpose,
} from "@/features/public/contact/validation";
import { normalizeSocialLabel } from "@/features/public/home/formatters";
import type { PublicProfile, PublicSocialLink } from "@/features/public/home/types";
import type { LandingPageContent } from "@/features/public/site/landing-content";
import { trackPortfolioEvent } from "@/lib/analytics";
import { getEmailComposeHref, getMailtoHref } from "@/lib/contact-links";

type ContactCtaSectionProps = {
  profile: PublicProfile;
  socialLinks: PublicSocialLink[];
  content: LandingPageContent["contact"];
};

type ContactApiResponse = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export function ContactCtaSection({ profile, socialLinks, content }: ContactCtaSectionProps) {
  const { t } = usePublicI18n();

  const [purpose, setPurpose] = useState<ContactPurpose>("recruitment");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const copyEmailTimerRef = useRef<number | null>(null);
  const copyBriefTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyEmailTimerRef.current !== null) {
        window.clearTimeout(copyEmailTimerRef.current);
      }
      if (copyBriefTimerRef.current !== null) {
        window.clearTimeout(copyBriefTimerRef.current);
      }
    };
  }, []);

  const activePurposeMeta = useMemo(() => getContactPurposeMeta(purpose), [purpose]);
  const effectiveSubject = activePurposeMeta.defaultSubject;

  const guidedPreview = useMemo(
    () =>
      buildGuidedMessagePreview({
        recipientName: profile.fullName,
        name,
        organization,
        email,
        purpose,
        subject: effectiveSubject,
        message,
      }),
    [effectiveSubject, email, message, name, organization, profile.fullName, purpose],
  );

  const mailtoHref = useMemo(
    () =>
      getMailtoHref(profile.email, {
        subject: `[${activePurposeMeta.shortTag}] ${effectiveSubject}`,
        body: guidedPreview,
      }),
    [activePurposeMeta.shortTag, effectiveSubject, guidedPreview, profile.email],
  );

  const gmailHref = useMemo(
    () =>
      getEmailComposeHref(profile.email, {
        subject: `[${activePurposeMeta.shortTag}] ${effectiveSubject}`,
        body: guidedPreview,
      }),
    [activePurposeMeta.shortTag, effectiveSubject, guidedPreview, profile.email],
  );

  async function handleCopyEmail() {
    if (!profile.email.trim()) return;

    try {
      await navigator.clipboard.writeText(profile.email.trim());
      setCopiedEmail(true);
      trackPortfolioEvent("contact_copy_email");

      if (copyEmailTimerRef.current !== null) {
        window.clearTimeout(copyEmailTimerRef.current);
      }
      copyEmailTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      window.location.href = getMailtoHref(profile.email);
    }
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(guidedPreview);
      setCopiedBrief(true);
      trackPortfolioEvent("contact_copy_brief", { purpose });

      if (copyBriefTimerRef.current !== null) {
        window.clearTimeout(copyBriefTimerRef.current);
      }
      copyBriefTimerRef.current = window.setTimeout(() => {
        setCopiedBrief(false);
      }, 2200);
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Browser tidak mengizinkan penyalinan otomatis. Buka pratinjau pesan untuk menyalin teks secara manual.",
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus({ type: "idle", text: "" });
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          organization,
          email,
          purpose,
          subject: effectiveSubject,
          message,
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({
        ok: false,
        message: "Respons server tidak dapat dibaca.",
      }))) as ContactApiResponse;

      if (!response.ok || !payload.ok) {
        setFieldErrors(payload.fieldErrors ?? {});
        setSubmitStatus({
          type: "error",
          text:
            payload.message ??
            "Pesan belum dapat dikirim. Periksa kembali isian formulir atau gunakan email langsung.",
        });
        return;
      }

      trackPortfolioEvent("contact_form_submit", { purpose });
      setSubmitStatus({
        type: "success",
        text:
          payload.message ??
          "Pesan berhasil dikirim! Saya akan membalas melalui email sesegera mungkin.",
      });
      setName("");
      setOrganization("");
      setEmail("");
      setMessage("");
      setHoneypot("");
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Koneksi ke server terputus. Silakan coba lagi atau salin teks pesan untuk dikirim via email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const rawButtonLabel = content.buttonLabel?.trim() ?? "";
  const submitLabel =
    rawButtonLabel && rawButtonLabel.toLowerCase() !== "hubungi saya"
      ? t(rawButtonLabel)
      : t("Kirim Pesan");

  return (
    <section id="contact" aria-labelledby="contact-heading" className="editorial-section">
      <div className="editorial-container">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-9">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
            <div className="flex flex-col gap-5">
              <div>
                <p className="eyebrow text-primary">{t(content.eyebrow)}</p>
                <h2
                  id="contact-heading"
                  className="mt-2.5 font-display text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  {t(content.title)}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                  {t(content.description)}
                </p>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-border bg-background/70 p-4">
                  <p className="eyebrow text-[0.65rem] text-muted-foreground">
                    {t("Email Langsung")}
                  </p>
                  <p className="mt-1 truncate font-mono text-xs font-medium text-foreground sm:text-sm">
                    {profile.email}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
                          {t("Tersalin")}
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          {t("Salin Email")}
                        </>
                      )}
                    </button>
                    <a
                      href={gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackPortfolioEvent("contact_email_click", { provider: "gmail" })
                      }
                      aria-label={t("Buka Gmail untuk menulis email")}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      Gmail
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {socialLinks.length > 0 ? (
                  <div className="rounded-2xl border border-border bg-background/70 p-4">
                    <p className="eyebrow text-[0.65rem] text-muted-foreground">
                      {t(content.socialLabel)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {socialLinks.map((link) => {
                        const label = normalizeSocialLabel(link.label, link.platform);

                        return (
                          <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackPortfolioEvent("social_link_click", {
                                platform: label,
                                source: "contact",
                              })
                            }
                            aria-label={`${label} (buka di tab baru)`}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                          >
                            {label}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
                  {profile.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                      {profile.location}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5 text-primary" aria-hidden="true" />
                    {t("Estimasi balasan: 1×24 jam kerja")}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-5 sm:p-6">
              <div className="border-b border-border pb-3.5">
                <h3 className="font-display text-lg font-medium text-foreground sm:text-xl">
                  {t("Kirim Pesan Langsung")}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {t(
                    "Tersimpan langsung ke kotak masuk saya, atau salin teks untuk dikirim lewat aplikasi email Anda.",
                  )}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
                {/* Honeypot anti-bot dengan nama acak agar tidak terisi Chrome Autofill / password manager */}
                <div
                  className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  aria-hidden="true"
                >
                  <label htmlFor="contact-hp-ref">Biarkan kolom ini kosong</label>
                  <input
                    id="contact-hp-ref"
                    name="hp_ref_token"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    spellCheck={false}
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-bwignore="true"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      {t("Nama Lengkap")} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Contoh: Budi Santoso"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={Boolean(fieldErrors.name?.length)}
                      className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                    />
                    {fieldErrors.name?.[0] ? (
                      <p className="mt-1 text-xs text-destructive">{fieldErrors.name[0]}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      {t("Alamat Email")} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={320}
                      placeholder="nama@perusahaan.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      aria-invalid={Boolean(fieldErrors.email?.length)}
                      className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                    />
                    {fieldErrors.email?.[0] ? (
                      <p className="mt-1 text-xs text-destructive">{fieldErrors.email[0]}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      {t("Tujuan Pesan")}
                    </label>
                    <select
                      id="contact-purpose"
                      name="purpose"
                      value={purpose}
                      onChange={(event) => setPurpose(event.target.value as ContactPurpose)}
                      className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                    >
                      {CONTACT_PURPOSE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      {t("Perusahaan / Instansi")}{" "}
                      <span className="font-normal text-muted-foreground">({t("Opsional")})</span>
                    </label>
                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      maxLength={100}
                      placeholder="Contoh: PT Teknologi Nusantara"
                      value={organization}
                      onChange={(event) => setOrganization(event.target.value)}
                      className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    {t("Pesan / Ringkasan Kebutuhan")} <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    maxLength={3000}
                    placeholder={activePurposeMeta.placeholder}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.message?.length)}
                    className="w-full resize-y rounded-lg border border-border bg-card px-3 py-2 text-sm leading-6 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                  />
                  {fieldErrors.message?.[0] ? (
                    <p className="mt-1 text-xs text-destructive">{fieldErrors.message[0]}</p>
                  ) : null}
                </div>

                <div className="rounded-xl border border-border/80 bg-card/80 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => setShowPreview((current) => !current)}
                    aria-expanded={showPreview}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-md text-left text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <span className="eyebrow text-[0.65rem] text-muted-foreground">
                      {t("Pratinjau Format Pesan")}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {showPreview ? (
                        <>
                          <EyeOff className="size-3.5" aria-hidden="true" />
                          {t("Sembunyikan")}
                        </>
                      ) : (
                        <>
                          <Eye className="size-3.5" aria-hidden="true" />
                          {t("Tampilkan")}
                        </>
                      )}
                    </span>
                  </button>
                  {showPreview ? (
                    <pre className="mt-2.5 max-h-36 overflow-y-auto border-t border-border pt-2.5 font-mono text-xs leading-5 whitespace-pre-wrap text-muted-foreground">
                      {guidedPreview}
                    </pre>
                  ) : null}
                </div>

                {submitStatus.type !== "idle" ? (
                  <div
                    role={submitStatus.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs leading-5 ${
                      submitStatus.type === "success"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-destructive/30 bg-destructive/10 text-destructive"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{submitStatus.text}</span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="portfolio-primary-button inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                        {t("Mengirim...")}
                      </>
                    ) : (
                      <>
                        <Send className="size-3.5" aria-hidden="true" />
                        {submitLabel}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
                        {t("Teks Tersalin")}
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        {t("Salin Teks")}
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoHref}
                    onClick={() =>
                      trackPortfolioEvent("contact_email_click", { provider: "mailto" })
                    }
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    {t("Kirim via Email")}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
