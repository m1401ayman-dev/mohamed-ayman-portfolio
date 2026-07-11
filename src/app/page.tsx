import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { ServicesPreview } from '@/components/sections/ServicesPreview'
import { EngineeringDashboard } from '@/components/sections/EngineeringDashboard'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { EngineeringToolsPreview } from '@/components/sections/EngineeringToolsPreview'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ path: '/' })

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <EngineeringDashboard />
      <AboutPreview />
      <FeaturedProjects />
      <ServicesPreview />
      <EngineeringToolsPreview />
      <ContactCTA />
    </>
  )
}
