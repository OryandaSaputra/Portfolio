import { z } from "zod";

const safeHrefSchema = z
  .string()
  .trim()
  .min(1, "URL is required.")
  .max(2048, "URL is too long.")
  .refine(
    (value) =>
      value.startsWith("#") ||
      (value.startsWith("/") && !value.startsWith("//")) ||
      /^https?:\/\//i.test(value) ||
      /^mailto:/i.test(value),
    "Use an internal link, an HTTPS URL, or an email address.",
  );

const copyField = (max: number) => z.string().trim().max(max, `Maximum ${max} characters.`);

export const landingPageContentSchema = z.object({
  sectionOrder: z
    .object({
      projects: z.number().int().min(1).max(7),
      about: z.number().int().min(1).max(7),
      experience: z.number().int().min(1).max(7),
      skills: z.number().int().min(1).max(7),
      education: z.number().int().min(1).max(7),
      certifications: z.number().int().min(1).max(7),
      contact: z.number().int().min(1).max(7),
    })
    .refine(
      (order) => new Set(Object.values(order)).size === 7,
      "Each section must have a unique order number.",
    ),
  hero: z.object({
    headline: z.string().trim().min(1).max(180),
    introduction: copyField(500),
    primaryCtaLabel: z.string().trim().min(1).max(80),
    primaryCtaHref: safeHrefSchema,
    primaryCtaDescription: copyField(240),
    cvCtaLabel: z.string().trim().min(1).max(80),
    cvCtaDescription: copyField(240),
    emailCtaLabel: z.string().trim().min(1).max(80),
    emailCtaDescription: copyField(240),
    focusLabel: z.string().trim().min(1).max(80),
  }),
  about: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
    linkLabel: z.string().trim().min(1).max(100),
    linkHref: safeHrefSchema,
  }),
  projects: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
    emptyTitle: z.string().trim().min(1).max(180),
    emptyDescription: copyField(1200),
    emptyNote: copyField(1200),
    allProjectsLabel: z.string().trim().min(1).max(100),
    allProjectsDescription: copyField(240),
  }),
  experience: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
  }),
  skills: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
  }),
  education: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
  }),
  certifications: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(100),
    index: copyField(60),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
  }),
  contact: z.object({
    visible: z.boolean(),
    eyebrow: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(180),
    description: copyField(1200),
    buttonLabel: z.string().trim().min(1).max(80),
    buttonDescription: copyField(240),
    socialLabel: z.string().trim().min(1).max(100),
  }),
});

export const siteSettingsFormSchema = z.object({
  siteName: z.string().trim().min(2).max(160),
  siteTagline: copyField(240),
  defaultSeoTitle: copyField(200),
  defaultSeoDescription: copyField(1000),
});

export type LandingPageContentFormValues = z.infer<typeof landingPageContentSchema>;
export type SiteSettingsFormValues = z.infer<typeof siteSettingsFormSchema>;
