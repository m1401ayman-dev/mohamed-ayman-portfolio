# Patch Notes

## Initial production-readiness patch

- Upgraded the app to Next.js 16.2.10, React 19.2, Framer Motion 12, and ESLint 9.
- Added `package-lock.json` for reproducible installs.
- Added flat ESLint config via `eslint.config.mjs` and changed `npm run lint` to `eslint .`.
- Added a PostCSS override to remove the npm audit vulnerability reported through Next's nested PostCSS dependency.
- Removed `next/font/google` usage so production builds do not depend on downloading Google Fonts at build time.
- Added local CSS font-stack fallbacks through CSS variables in `src/styles/globals.css`.
- Replaced raw `<img>` usage in the main project UI with `next/image`.
- Made `ProjectCard` an explicit Client Component because it uses Framer Motion.
- Reworked the contact form so it no longer displays a fake “message sent” state. It now opens the visitor's email app with a prepared message via `mailto:`.
- Added a real Open Graph image at `public/images/og-default.jpg`.
- Made `SITE.url` configurable through `NEXT_PUBLIC_SITE_URL`.
- Removed unsupported `eslint` config from `next.config.js`.
- Updated README deployment and tech-stack notes.

## Agency-quality polish pass

No new pages, routes, data models, or product features were added. This pass focused entirely on visual quality and interaction refinement:

- Refined the global design system: smoother typography scale, premium gold gradient, focus-visible states, reduced-motion handling, refined surfaces, and subtle engineering-grid textures.
- Improved spacing rhythm across every page: hero, section padding, page intros, grid spacing, detail sections, CTAs, and legal/contact pages.
- Reworked the navigation and footer treatment for a more premium consultancy feel, including cleaner glass treatment, active states, mobile menu polish, and stronger link affordances.
- Elevated the homepage hero with stronger hierarchy, better image composition, more polished stats, and a refined featured case-study card.
- Improved project cards, service cards, contact cards, software cards, metadata tables, gallery images, and CTA panels with consistent premium card styling.
- Upgraded image treatment with better contrast, saturation, hover motion, overlays, gallery captions, and lightbox presentation.
- Improved accessibility details: visible focus styles, active navigation state, `aria-current`, `aria-expanded`, button types, clearer form focus states, and reduced-motion CSS.
- Improved responsiveness for mobile and tablet layouts without changing the underlying component architecture.

## Creative Director final premium polish

No new pages, routes, data models, or architecture changes were made. This pass focused exclusively on final art direction and premium polish:

- Rebuilt the visual atmosphere with deeper editorial spacing, refined surface depth, subtle blueprint integration, and quieter gold usage.
- Elevated the hero into a trust-building engineering brand moment with stronger hierarchy, emotional composition, framed imagery, and premium CTA treatment.
- Reworked project, service, contact, software, metadata, gallery, lightbox, footer, and 404 treatments for consistent agency-level polish.
- Redesigned the project detail flow into a premium case-study narrative, especially for Capital Med: hero, overview, challenge, role, decisions, solutions, gallery, deliverables, lessons learned, and related projects.
- Improved image presentation with larger framed compositions, stronger overlays, better contrast, captions, filter controls, and lightbox depth.
- Added `CREATIVE_REVIEW.md` documenting three review passes, weaknesses found, improvements made, and remaining constraints.

## Recommended verification before deployment

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm audit --omit=dev --audit-level=moderate
```

## Production note

Before deploying, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

For true server-side contact-form delivery, connect an email service such as Resend, SendGrid, or Formspree and replace the mailto submit flow in `src/components/sections/ContactForm.tsx`.
