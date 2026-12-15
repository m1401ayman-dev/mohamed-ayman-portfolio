import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BackToTop } from '@/components/ui/BackToTop'
import { buildMetadata } from '@/lib/seo'
import { PersonSchema } from '@/components/ui/Schema'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { ScrollRefresh } from '@/components/motion/ScrollRefresh'
import { ContextCursor } from '@/components/ui/ContextCursor'
import { PageTransition } from '@/components/ui/PageTransition'
import '@/styles/globals.css'

// IBM Plex, self-hosted (SIL Open Font License). No network fetch at build time.
const plex = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex',
  display: 'swap',
})
const plexArabic = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex-arabic',
  preload: false,
  display: 'swap',
})
const plexMono = localFont({
  src: [
    { path: '../fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex-mono',
  preload: false,
  display: 'swap',
})

export const metadata: Metadata = buildMetadata({})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plex.variable} ${plexArabic.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion-ok');setTimeout(function(){d.classList.add('motion-fallback')},4500)}}catch(e){}" }} />
      </head>
      <body suppressHydrationWarning className="overflow-x-hidden bg-ink text-paper antialiased">
        <PersonSchema />
        <SmoothScroll />
        <ScrollRefresh />
        <ContextCursor />
        <PageTransition />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
