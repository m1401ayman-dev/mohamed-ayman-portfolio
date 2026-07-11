import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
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
    <Section className="pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="black">
      <Reveal>
        <div className="mb-14 max-w-5xl lg:mb-16">
          <div className="eyebrow">Services</div>
          <h1 className="sec-heading mb-7">
            What I <em>deliver</em>
          </h1>
          <p className="body-copy max-w-[680px]">
            End-to-end engineering services — from first load calculation to contractor-ready documentation and
            zero-clash BIM models.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {SERVICES.map((svc, i) => (
          <Reveal key={svc.slug} delay={(i % 4) * 0.06}>
            <Link href={`/services/${svc.slug}`} className="premium-card group block h-full bg-black p-8 sm:p-9 lg:p-10">
              <div className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-gold via-gold2 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="mb-8 flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center border border-white/[0.09] bg-white/[0.025] text-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-gold/[0.38] group-hover:bg-gold/[0.07]">
                  {svc.icon}
                </span>
                <span className="font-syne text-[3.4rem] font-extrabold leading-none tracking-[-0.08em] text-white/[0.055]">
                  {svc.number}
                </span>
              </div>
              <h3 className="mb-3.5 font-syne text-[1.08rem] font-bold leading-tight tracking-[-0.035em] text-white">
                {svc.title}
              </h3>
              <p className="mb-7 text-[0.82rem] leading-[1.8] text-white/[0.42]">{svc.description}</p>
              <ul className="flex flex-col gap-2.5">
                {svc.items.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.73rem] leading-relaxed text-white/[0.36]">
                    <span className="mt-2 h-px w-4 flex-none bg-gold/[0.70]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-3 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                Learn more
                <span className="h-px w-8 bg-gold/[0.52]" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
