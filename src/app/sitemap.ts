import { MetadataRoute } from 'next'
import { PROJECTS } from '@/data/projects'
import { SERVICES } from '@/data/services'
import { SITE } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url

  const staticPages = [
    { url: base, lastModified: new Date(), priority: 1.0, changeFrequency: 'monthly' as const },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${base}/projects`, lastModified: new Date(), priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${base}/services`, lastModified: new Date(), priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${base}/tools`, lastModified: new Date(), priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${base}/tools/hvac-air-distribution-simulator`, lastModified: new Date(), priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.7, changeFrequency: 'yearly' as const },
  ]

  const projectPages = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }))

  const servicePages = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  }))

  return [...staticPages, ...projectPages, ...servicePages]
}
