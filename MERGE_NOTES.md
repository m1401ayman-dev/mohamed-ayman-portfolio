# Merge Notes — Technical Improvements from v2

Base version: `project-atlas-cv-social-links`
Merged from: `project-atlas-v2`

## Added

- `src/app/opengraph-image.tsx`
  - Dynamic Open Graph image for better LinkedIn / WhatsApp link preview.
  - Updated copy to match the approved positioning: HVAC BIM Coordination, VRV Engineering, LOD 350–400.

- `src/components/ui/Breadcrumb.tsx`
  - Reusable breadcrumb component.
  - Added to project detail pages and service detail pages.

- `src/components/ui/Schema.tsx`
  - Added structured data for Person/ProfilePage.
  - Added structured data for project pages.
  - Includes LinkedIn, Behance, Facebook, Instagram in `sameAs`.

## Updated

- `src/app/layout.tsx`
  - Injects `PersonSchema` globally.

- `src/app/projects/[slug]/page.tsx`
  - Adds `ProjectSchema`.
  - Adds breadcrumbs: Home / Projects / Project Name.

- `src/app/services/[slug]/page.tsx`
  - Adds breadcrumbs: Home / Services / Service Name.

## Not Changed

- Approved design direction was preserved.
- Existing CV and social links were preserved.
- Capital Med content corrections were preserved.
- KAITECH training project separation was preserved.
- No new project content was invented.
