# Project Atlas — Mohamed Ayman Esmail

Digital headquarters for a mechanical & BIM engineer.

---

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deployment (Vercel — recommended)

```bash
npm i -g vercel
vercel login
vercel --prod
```

Or push to GitHub → connect repo on vercel.com → deploy automatically on every push.

Set this environment variable before production deployment:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

It is used for canonical URLs, sitemap metadata, and Open Graph image URLs.

---

## Adding a New Project

1. Open `src/data/projects.ts`
2. Add a new object to the `PROJECTS` array (copy any existing project as template)
3. Drop images into `public/images/projects/[your-slug]/`
4. No component changes required — it works immediately

## Adding a New Drawing to an Existing Project

1. Copy the image file into `public/images/projects/[slug]/`
2. Add a new entry to the project's `gallery` array in `src/data/projects.ts`
3. Done — the gallery picks it up automatically

## Project Gallery Image Categories

| Category    | Use for                          |
|-------------|----------------------------------|
| `render`    | Architectural renders            |
| `hvac`      | HVAC duct/layout drawings        |
| `chw`       | Chilled/heating water piping     |
| `bim`       | Revit 3D model screenshots       |
| `plumbing`  | Plumbing shop drawings           |
| `vrv`       | VRV/VRF piping plans             |

## Image Size Guidelines

| Size  | Tailwind class        | Best for                    |
|-------|-----------------------|-----------------------------|
| `lg`  | `col-span-2 h-[340px]` | Hero / cover / full-width   |
| `md`  | `h-[280px]`            | Standard drawings           |
| `sm`  | `h-[240px]`            | Details / thumbnails        |

## Updating Contact Info

Edit `src/data/site.ts` → `SITE` object.

The contact form sends messages directly through [Formspree](https://formspree.io) when this environment variable is set (create a free form there and copy its ID, e.g. `xyzabcd`):

```bash
NEXT_PUBLIC_FORMSPREE_ID=xyzabcd
```

Without it, the form falls back to opening the visitor's email app with a pre-filled message (`mailto:`), and shows your email address in case no email app is configured.

Build reports, changelogs and QA notes live in `docs/` (QA screenshots and videos in `docs/qa/` are git-ignored).

## Updating Your Name / LinkedIn / Behance

Edit `src/data/site.ts`:
```ts
export const SITE = {
  ...
  social: {
    linkedin: 'https://linkedin.com/in/your-profile',
    behance:  'https://behance.net/your-profile',
  },
}
```

Then add links to `Footer.tsx` using `SITE.social.linkedin`.

---

## Tech Stack

| Package         | Version | Purpose              |
|-----------------|---------|----------------------|
| Next.js         | 16.2    | Framework            |
| React           | 19.2    | UI library           |
| TypeScript      | 5.5     | Type safety          |
| Tailwind CSS    | 3.4     | Styling              |
| Framer Motion   | 12      | Animations           |
| Lucide React    | 0.408   | Icons                |

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx           Root layout (nav, footer)
│   ├── page.tsx             Home
│   ├── about/page.tsx       About
│   ├── projects/
│   │   ├── page.tsx         Projects index (filterable)
│   │   └── [slug]/page.tsx  Project case study
│   ├── services/
│   │   ├── page.tsx         Services index
│   │   └── [slug]/page.tsx  Service detail
│   ├── contact/page.tsx     Contact
│   ├── privacy/page.tsx     Privacy policy
│   ├── not-found.tsx        404
│   └── sitemap.ts           Auto-generated sitemap
├── components/
│   ├── layout/              Navbar, Footer
│   ├── sections/            Hero, Marquee, About, Services, CTA…
│   ├── ui/                  Button, Container, Section, Lightbox…
│   └── project/             ProjectCard, ProjectGallery, MetaTable
├── data/
│   ├── projects.ts          ← ALL project content lives here
│   ├── services.ts          ← All service content
│   └── site.ts              ← Site config, skills, experience
├── hooks/                   useScrollReveal, useCounter
├── lib/                     utils.ts, seo.ts
├── types/                   project.ts
└── styles/                  globals.css
```
