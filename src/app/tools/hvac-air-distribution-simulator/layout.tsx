import type { Metadata } from 'next'
import { SITE } from '@/data/site'
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `HVAC Air Distribution Simulator | ${SITE.name}`,
  description: 'Interactive HVAC air-distribution design tool for diffuser placement, airflow balance, occupied-zone comfort, preliminary calculations and engineering reporting.',
  alternates: { canonical: `${SITE.url}/tools/hvac-air-distribution-simulator` },
  openGraph: { title: `HVAC Air Distribution Simulator | ${SITE.name}`, description: 'Interactive HVAC air-distribution design tool for early-stage engineering studies.', url: `${SITE.url}/tools/hvac-air-distribution-simulator`, images: ['/images/tools/hvac-simulator-preview.svg'], type: 'website' },
}
export default function SimulatorLayout({children}:{children:React.ReactNode}){return children}
