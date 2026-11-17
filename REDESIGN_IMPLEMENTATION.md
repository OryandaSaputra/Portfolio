# Personal Website — Redesign Implementation Notes

This document records the design direction retained from the previous redesign and the updates made in the latest full audit.

## Visual direction

- Editorial portfolio layout with warm neutral surfaces, clear typography, restrained dividers, and generous whitespace.
- Subtle violet accents and restrained interaction states.
- Light theme as the public default, with a dark theme option.
- Profile-led hero section using CMS-managed profile media.
- Responsive navigation with a compact mobile menu.

## Public website

- Main sections: Home, Projects, About, Experience, Skills, Education, Certifications, and Contact.
- Project listing includes all Published projects; Featured only controls homepage priority.
- Work and organization experience are presented in a shared timeline.
- Skills are grouped by category without arbitrary proficiency percentages.
- Education and certification records use a consistent credential layout.
- Project case studies share the public design system.
- Public interface defaults to English. The ID/EN language switcher remains available for visitors who explicitly prefer Indonesian.
- Portfolio content entered through the CMS remains owner-managed content and is not silently rewritten.

## Latest content and language update

- The public language provider now defaults to English and restores a saved EN/ID preference after hydration.
- The language control is available in the public header on desktop and mobile.
- The document `lang` attribute follows the selected language.
- Root, homepage, project catalog, and project case-study metadata use English-first copy and `en_US` Open Graph locale.
- The Hero now has CMS-managed headline and concise introduction fields.
- The profile seed includes an About biography for new installations; existing profile rows are not overwritten.
- The project seed includes case-study background, problem, solution, and implementation-consideration drafts. Existing project rows are not overwritten.

## Latest project-cover update

- Featured project, project catalog, project case-study hero, and gallery use a consistent landscape 16:9 presentation.
- `object-contain` preserves the full cover image and screenshot content.
- A neutral background handles images whose source dimensions are not 16:9.
- Contain-fit covers do not zoom on hover, avoiding edge clipping.

## Admin dashboard

- Admin UI labels, form copy, validation, notifications, and confirmation dialogs use English.
- Dashboard summary includes organization experience records.
- The unread-message statistic was removed because the Messages inbox workflow is not implemented.
- Messages remains disabled; public contact links currently open the visitor's email application.

## Preserved functionality

- Neon PostgreSQL schema and existing migrations.
- Server-side Drizzle queries and data loading.
- Admin authentication, session management, and CRUD actions.
- Vercel Blob upload and media cleanup.
- Project publication and case-study visibility rules.
- Public routes, social links, and contact links.

No schema migration or dependency change was introduced by this audit.

## Apply locally

See [INSTALLATION.md](./INSTALLATION.md) for Node.js 24 setup, environment variables, safe database migration, local execution, and Vercel deployment.

## Verification status

TypeScript/TSX syntax parsing completed for 191 files with zero syntax diagnostics. Full lint, project typecheck, production build, browser interaction testing, live database verification, and deployment remain pending because the available runtime uses Node.js 22.16.0 while the project requires Node.js 24.x, dependency installation timed out, and no production service credentials were supplied. Run `npm ci` and `npm run check` in the target Node.js 24 environment before production release.

## Latest follow-up — Indonesian-only public website and categories

This update supersedes the earlier English-first and EN/ID switcher notes above.

- The public website now uses Bahasa Indonesia only; the language switcher and local-storage language preference were removed.
- Root HTML language and Open Graph locale use `id` / `id_ID`.
- Homepage and catalog project cards now use a consistent compact grid; the oversized first card was removed.
- Projects have separate `project_category` values: `magang`, `akademik`, `pribadi`, and `freelance`. The existing `project_type` field remains for the system/domain type.
- The credentials section is titled Sertifikat dan Sertifikasi and supports category filtering.
- Admin forms and the public UI support the new project and credential categories.
- Database migration `0003_project_and_credential_categories.sql` is required for existing databases.
