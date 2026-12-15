import { existsSync } from 'node:fs'
import path from 'node:path'
import { SITE } from '@/data/site'
import type { Project } from '@/types/project'
import { placeLabel } from '@/lib/utils'

/** Person + ProfilePage schema — injected in root layout */
export function PersonSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateCreated: '2026-01-01',
    mainEntity: {
      '@type': 'Person',
      name: SITE.name,
      jobTitle: 'HVAC BIM Engineer | BIM Coordination | VRV Engineering',
      description: SITE.description,
      url: SITE.url,
      ...(existsSync(path.join(process.cwd(), 'public', 'images', 'about', 'portrait.jpg')) ? { image: `${SITE.url}/images/about/portrait.jpg` } : {}),
      email: SITE.email,
      telephone: SITE.phone,
      sameAs: [
        SITE.social.linkedin,
        SITE.social.behance,
        SITE.social.facebook,
        SITE.social.instagram,
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cairo',
        addressCountry: 'EG',
      },
      areaServed: ['Egypt', 'Saudi Arabia', 'Qatar', 'United Arab Emirates', 'United States'],
      knowsAbout: [
        'HVAC Engineering',
        'BIM Coordination',
        'Revit MEP',
        'Navisworks',
        'Clash Detection',
        'Daikin VRV',
        'AutoCAD',
        'MEP Shop Drawings',
        'Chilled Water Systems',
        'Heating Water Systems',
        'Technical Sales Engineering',
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/** CreativeWork schema for individual project pages */
export function ProjectSchema({ project }: { project: Project }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.overview,
    url: `${SITE.url}/projects/${project.slug}`,
    image: `${SITE.url}${project.cover}`,
    author: {
      '@type': 'Person',
      name: SITE.name,
      url: SITE.url,
    },
    dateCreated: project.meta.year.slice(0, 4),
    locationCreated: {
      '@type': 'Place',
      name: placeLabel(project.meta),
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
