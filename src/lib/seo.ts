import type { Metadata } from 'next'
import { SITE } from '@/data/site'

interface SeoOptions {
  title?: string
  description?: string
  path?: string
  image?: string
}

export function buildMetadata({ title, description, path = '', image }: SeoOptions): Metadata {
  const fullTitle = title ? `${title} — ${SITE.name}` : SITE.title
  const desc = description ?? SITE.description
  const url = `${SITE.url}${path}`
  const ogImage = image ?? `${SITE.url}/images/og-mohamed-ayman.jpg`

  return {
    metadataBase: new URL(SITE.url),
    title: fullTitle,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
  }
}
