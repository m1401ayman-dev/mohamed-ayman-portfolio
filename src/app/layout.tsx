import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BackToTop } from '@/components/ui/BackToTop'
import { buildMetadata } from '@/lib/seo'
import { PersonSchema } from '@/components/ui/Schema'
import '@/styles/globals.css'

export const metadata: Metadata = buildMetadata({})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="overflow-x-hidden bg-black font-inter text-white antialiased">
        <PersonSchema />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
