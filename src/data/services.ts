import type { Service } from '@/types/project'

export const SERVICES: Service[] = [
  {
    slug: 'hvac-bim-modeling',
    number: '01',
    icon: '🏗️',
    title: 'HVAC BIM Modeling',
    description: 'Full MEP 3D models in Revit — tagged, scheduled, and coordinated. Contractor-ready, zero-clash output.',
    longDescription:
      'Complete HVAC BIM modeling in Revit MEP — from initial space planning through to a fully tagged, scheduled, and coordinated 3D model ready for shop drawing extraction. Every model is built to be construction-ready, not just a visual reference.',
    items: ['Revit MEP full modeling', 'Family creation', 'Equipment scheduling', 'Sheet extraction', 'Worksharing & BIM 360'],
    relatedProjectSlugs: ['capital-med', 'demerdash-hospital', 'technology-university'],
  },
  {
    slug: 'bim-coordination-clash-detection',
    number: '02',
    icon: '🔍',
    title: 'BIM Coordination & Clash Detection',
    description: 'Multi-discipline coordination using Navisworks. Identify, resolve, and document every clash before construction.',
    longDescription:
      'Multi-discipline BIM coordination using Navisworks to catch conflicts between HVAC, structure, and architecture before they reach the construction site. Every clash is documented and tracked through to resolution.',
    items: ['Navisworks clash detection', 'Clash matrix reports', 'Resolution documentation', '4D–7D BIM simulation'],
    relatedProjectSlugs: ['capital-med', 'demerdash-hospital', 'technology-university'],
  },
  {
    slug: 'hvac-system-design',
    number: '03',
    icon: '📐',
    title: 'HVAC System Design',
    description: 'Complete HVAC engineering from load calculation to fully documented shop drawing packages.',
    longDescription:
      'End-to-end HVAC system design starting from HAP load calculations through to equipment selection, duct and pipe sizing, and complete shop drawing packages ready for construction.',
    items: ['Load estimation — HAP', 'System selection', 'Duct & pipe sizing', 'BOQ & QS'],
    relatedProjectSlugs: ['5th-square-lake', 'tmg-sales-center'],
  },
  {
    slug: 'shop-drawings-ifc',
    number: '04',
    icon: '📄',
    title: 'Shop Drawings & IFC Documentation',
    description: 'Production-quality shop drawings submitted for IFC approval. Complete drawing packages for all MEP disciplines.',
    longDescription:
      'Production-quality shop drawings prepared to IFC (Issued for Construction) standard, covering HVAC, plumbing, and piping disciplines — formatted for contractor execution and consultant approval.',
    items: ['AutoCAD shop drawings', 'Revit sheet extraction', 'IFC documentation', 'As-built support'],
    relatedProjectSlugs: ['sana-business-park', 'capital-med'],
  },
  {
    slug: 'chilled-heating-water',
    number: '05',
    icon: '❄️',
    title: 'Chilled & Heating Water Systems',
    description: 'Full hydraulic design and documentation for CHW/HW systems. Pipe sizing, flow rates, BOP levels, riser diagrams.',
    longDescription:
      'Complete chilled water and heating water system design — hydraulic calculations, pipe sizing across the full diameter range, pump selection, and riser diagram documentation.',
    items: ['CHW/HW pipe design', 'Hydraulic calculations', 'Pump selection', 'Riser diagrams'],
    relatedProjectSlugs: ['capital-med'],
  },
  {
    slug: 'vrv-vrf-design',
    number: '06',
    icon: '🌡️',
    title: 'VRV / VRF System Design',
    description: 'Precision Daikin VRV selection and documentation for multi-zone commercial and residential applications.',
    longDescription:
      'Daikin VRV/VRF system design from manufacturer selection software through to full refrigerant piping documentation — sized correctly for multi-zone commercial and residential applications.',
    items: ['Daikin server selection', 'Load-based sizing', 'Multi-zone commercial', 'Full documentation'],
    relatedProjectSlugs: ['helio-square', 'midlane', 'r5-new-capital', '5th-square-lake'],
  },
  {
    slug: 'revit-family-creation',
    number: '07',
    icon: '🔧',
    title: 'Revit Family Creation',
    description: 'Custom parametric Revit families for MEP equipment, fittings, and specialty items.',
    longDescription:
      'Custom parametric Revit family creation for MEP equipment and fittings not available in standard manufacturer libraries — built with correct connectors and schedule-ready parameters.',
    items: ['Parametric families', 'Equipment modeling', 'Connector setup', 'Schedule-ready'],
    relatedProjectSlugs: ['capital-med'],
  },
  {
    slug: 'technical-review-consulting',
    number: '08',
    icon: '📊',
    title: 'Technical Review & Consulting',
    description: 'Independent design validation, clash identification, and technical reporting for existing HVAC and MEP designs.',
    longDescription:
      'Independent technical review of existing HVAC and MEP designs — validating load calculations, identifying potential clashes, and producing clear technical reports for decision-making.',
    items: ['Design check & validation', 'Clash identification', 'Technical reports', 'Value engineering'],
    relatedProjectSlugs: [],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
