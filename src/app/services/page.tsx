import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { SERVICES } from '@/data/services'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Services',
  description:
    'HVAC BIM modeling, clash detection, shop drawings, VRV design, and technical consulting services for engineering firms, contractors, and developers.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <Section className="technical-grid pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="ink">
      <div className="mb-14 max-w-4xl">
        <div className="section-label mb-4">Services</div>
        <h1 className="sec-heading mb-7">What I deliver</h1>
        <p className="body-copy max-w-[680px]">
          End-to-end engineering services — from BIM model development and coordination through system design and construction documentation.
        </p>
      </div>
      <div className="border-t border-paper/[.15]">
        {SERVICES.map((svc) => (
          <Link key={svc.slug} href={`/services/${svc.slug}`} className="group grid gap-4 border-b border-paper/[.15] py-6 sm:grid-cols-[54px_1fr_1fr_auto] sm:items-center sm:py-7">
            <span className="font-mono text-[.75rem] text-paper/[.58]">{svc.number}</span>
            <h2 className="text-[1.2rem] font-semibold tracking-[-.03em] text-paper sm:text-[1.35rem]">{svc.title}</h2>
            <p className="text-[.9rem] leading-7 text-paper/[.58]">{svc.description}</p>
            <span className="text-resolved transition-transform group-hover:translate-x-1">↗</span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
