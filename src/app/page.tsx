import { EngineeringJourney } from '@/components/journey/EngineeringJourney'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { ServicesPreview } from '@/components/sections/ServicesPreview'
import { MotionWorkflow } from '@/components/sections/MotionWorkflow'
import { ToolsStack } from '@/components/sections/ToolsStack'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { PortraitSlot } from '@/components/ui/PortraitSlot'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ path: '/' })

/**
 * V8: Act I is one continuous camera move through real model geometry (Hero → Capital Med → plant →
 * Al-Demerdash → Selected work). ProofStrip (static Capital Med sheet before projects), LatestWorkAnnouncement
 * (old Demerdash scene) and Engineering3D (a second "coordinated in 3D" scene) are no longer mounted.
 */
export default function HomePage() {
  return (
    <>
      <EngineeringJourney />
      <FeaturedProjects />
      <ServicesPreview />
      <MotionWorkflow />
      <ToolsStack />
      <AboutPreview portrait={<PortraitSlot />} />
      <ContactCTA />
    </>
  )
}
