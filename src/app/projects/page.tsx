import { ProjectsShowcase, type ShowcaseItem } from '@/components/projects-page/ProjectsShowcase'
import { ProjectsIndex } from '@/components/projects-page/ProjectsIndex'
import { getProjectBySlug } from '@/data/projects'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Projects',
  description: 'HVAC and BIM coordination projects across medical, residential, commercial, education, and mixed-use developments in Egypt, Saudi Arabia, Qatar, the UAE and the USA.',
  path: '/projects',
})

/*
 * Showcase: projects that have a strong visual of Mohamed's own work (IFC geometry or vector shop drawings).
 * Metrics come from his files: La Plaza IFC, Al-Demerdash floor IFCs, the RSG as-built sheet count, and the Midlane upper-roof sheet
 * (64 system IDs and 111 RXYTQ20U outdoor-unit labels counted from the PDF text).
 */
const place = (slug: string) => { const p = getProjectBySlug(slug); return p ? `${p.meta.location}, ${p.meta.year}` : '' }
const SHOWCASE: ShowcaseItem[] = [
  { slug: 'capital-med', title: 'Capital Med', role: 'HVAC composite shop drawings and Revit MEP modeling across all floors, with chilled and heating water pipe sizing and routing.', metric: '≈ 20 km of ductwork modeled in La Plaza', place: place('capital-med'), image: '/images/projects-showcase/capital-med.webp', alt: 'La Plaza fourth-floor HVAC model: ducts, fittings and terminals from the Revit model', focus: '50% 55%' },
  { slug: 'demerdash-hospital', title: 'Al-Demerdash', role: 'Modeled and coordinated the medical gas networks on floors 1 to 3, re-routing and re-levelling against the other trades.', metric: '≈ 5.8 km of copper, six medical gases', place: place('demerdash-hospital'), image: '/images/projects-showcase/demerdash.webp', alt: 'Medical gas networks on floors 1 to 3 of Al-Demerdash Hospital', focus: '50% 70%' },
  { slug: 'rsg-turtle-bay-school', title: 'RSG Turtle Bay', role: 'Led the team that revised the mechanical and electrical models to the approved as-built drawings and issued them at LOD 500.', metric: '588 MEP sheets revised at LOD 500', place: place('rsg-turtle-bay-school'), image: '/images/projects-showcase/rsg.webp', alt: 'RSG Turtle Bay School mechanical model: ducts, chilled water, drainage and fire protection piping', focus: '50% 75%' },
  { slug: 'qatar-residential-mep-shop-drawings', title: 'Qatar Residential', role: 'Produced the full MEP shop drawing set for four residential buildings, with every open design item clouded and proposed on the sheet.', metric: '279 shop drawing sheets across 8 MEP trades', place: place('qatar-residential-mep-shop-drawings'), image: '/images/projects-showcase/qatar.webp', alt: 'Basement car park exhaust shop drawing for a residential building in Qatar', focus: '50% 40%', dim: true },
  { slug: 'midlane', title: 'Midlane', role: 'Designed the complete VRV system, from ground-floor retail through to the upper-roof outdoor unit yard.', metric: '64 VRV systems, 111 outdoor units on the upper roof', place: place('midlane'), image: '/images/projects-showcase/midlane.webp', alt: 'Midlane fourth-floor VRV plan: refrigerant piping and indoor units', focus: '50% 80%' },
  { slug: 'r5-new-capital', title: 'R5 New Capital', role: 'Designed complete VRV piping for residential units, sizing Daikin indoor units room by room and routing refrigerant piping through shared risers.', place: place('r5-new-capital'), image: '/images/projects-showcase/r5.webp', alt: 'R5 floor plan with VRV refrigerant piping routes', focus: '50% 80%' },
]

export default function ProjectsPage() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <ProjectsShowcase items={SHOWCASE} />
      <ProjectsIndex />
    </>
  )
}
