# Oryanda Personal Website — Concept B Implementation

## Approved visual direction

The approved implementation reference is **Concept B, Image 1**: a warm editorial portfolio with a calm ivory surface, taupe/brown actions, subtle lavender decorative shapes, refined serif display typography, and clean sans-serif body text.

### Visual system

- Background: warm ivory `#F8F5EF`.
- Primary text: deep warm charcoal `#29231E`.
- Primary action: taupe brown `#987858`.
- Card surface: soft ivory `#FFFDF9`.
- Secondary surface: beige `#EEE7DF`.
- Decorative accent: muted lavender `#EEE5F5`.
- Borders: warm neutral `#E5DDD2`.
- Display type: Cormorant Garamond.
- Body/UI type: Inter.
- Mono/metadata type: Inter with compact tracking.

The public light theme follows the approved reference. The optional dark theme uses warm charcoal/brown surfaces and restrained lavender accents so it remains part of the same visual identity rather than switching to a separate technology theme.

## Public pages

- `/`: profile-led hero, About, Education, Experience, featured Projects, Skills, Certifications, Contact, and footer.
- `/projects`: searchable and filterable project catalog.
- `/projects/[slug]`: individual project case study, including its summary, context, problem, solution, implementation considerations, learning, and gallery when those fields exist in CMS data.

The homepage section order now defaults to the approved editorial sequence: About, Education, Experience, Projects, Skills, Certifications, Contact. If a site owner has deliberately customized section order in the CMS, that custom order is preserved. The previous built-in default order is migrated to the new sequence when detected.

## Implementation principles

- Keep Next.js App Router, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle ORM, and Vercel Blob.
- No new runtime dependency and no database schema migration are introduced by this visual redesign.
- Public content continues to come from the existing CMS/database queries. No project, credential, experience, or achievement is fabricated in the UI.
- The profile image and CV continue to use CMS-managed media URLs.
- Existing project publication, visibility, search, filter, detail, and external-link behavior is retained.
- Existing admin routes, authentication, forms, database actions, and upload behavior are not restyled or rewritten by this public redesign.
- The public website remains Indonesian-only; no language switcher is added.

## Main files updated

- `src/app/globals.css`
- `src/components/public/hero-section.tsx`
- `src/components/public/education-section.tsx`
- `src/components/public/experience-section.tsx`
- `src/components/public/featured-projects-section.tsx`
- `src/components/public/skills-section.tsx`
- `src/components/public/contact-cta-section.tsx`
- `src/components/public/public-footer.tsx`
- `src/components/public/public-theme-toggle.tsx`
- `src/features/public/site/landing-content.ts`
- `docs/design-reference/concept-b-image-1.png`

## Responsive targets

The public design is authored for desktop widths around 1440px, 1280px, and 1024px, tablet at 768px, and mobile widths at 390px and 360px. The layout collapses into a single-column reading flow on mobile, keeps the mobile menu, and prevents content sections from being forced into fixed viewport heights.

## Local verification

Use Node.js 24.x as required by `package.json` and `.nvmrc`.

```powershell
npm ci
npm run check
npm run dev
```

The current handoff environment only has Node.js 22.16.0 and the package installation attempt timed out before Next.js and the complete toolchain were available. TypeScript/TSX syntax parsing passed, but ESLint, full TypeScript typecheck, Prettier, production build, and browser-based responsive QA still need to be run locally under Node.js 24.x with npm registry access.

No database migration is required for this visual update. Do not run database migration commands solely because of this redesign.
