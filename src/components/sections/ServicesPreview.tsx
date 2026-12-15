'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { SERVICES } from '@/data/services'

// One strong real image per service (project sheets and views).
const VISUALS: Record<string, { src: string; position?: string }> = {
  'hvac-bim-modeling': { src: '/images/projects/capital-med/hvac-bs1.jpg' },
  'bim-coordination-clash-detection': { src: '/images/projects/demerdash-hospital/release/viewport.webp', position: '50% 46%' },
  'hvac-system-design': { src: '/images/projects/tmg-sales-center/hvac-master-plan.jpg' },
  'shop-drawings-ifc': { src: '/images/projects/sana-business-park/valve-room-sections.jpg' },
  'chilled-heating-water': { src: '/images/projects/capital-med/chw-hw-bs1.jpg' },
  'vrv-vrf-design': { src: '/images/projects/midlane/vrv-roof.jpg' },
  'revit-family-creation': { src: '/images/projects/kaitech-fire-pump-training/bim-detail.jpg' },
  'technical-review-consulting': { src: '/images/projects/helio-square/b05-ground.jpg' },
}

/** Calm on purpose: a big line, the service names, and one image that follows the pointer. */
export function ServicesPreview() {
  const [active, setActive] = useState(0)
  // The panel images sit stacked and clipped, which browsers treat as not visible, so lazy loading never fetched them (only 1 of 8 loaded).
  // Once the section is within about one screen, mount all of them so the first hover never shows an empty frame.
  const [armed, setArmed] = useState(false)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setArmed(true); io.disconnect() } }, { rootMargin: '900px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={root} id="services" className="paper-space px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-[clamp(3.4rem,9.6vw,11.5rem)] font-semibold uppercase leading-[.86] tracking-[-.06em] text-ink">What I deliver</h2>
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:gap-20">
          <ul className="border-t border-ink/[.2]">
            {SERVICES.map((service, i) => (
              <li key={service.slug} className="border-b border-ink/[.16]">
                <Link
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-cursor-label="Service"
                  className={`block py-4 text-[clamp(1.7rem,3.4vw,4.2rem)] font-medium leading-[1.04] tracking-[-.045em] transition-all duration-500 ease-out lg:py-5 ${i === active ? 'translate-x-3 text-ink' : 'text-ink/[.58] hover:text-ink'}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100svh-9rem)]">
              <div className="relative aspect-[7/5] w-full overflow-hidden bg-white">
                {SERVICES.map((service, i) => {
                  const v = VISUALS[service.slug]
                  if (!v || (!armed && i !== active)) return null
                  return (
                    <div key={service.slug} aria-hidden={i !== active} className="absolute inset-0 transition-[clip-path] duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)]" style={{ clipPath: i === active ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}>
                      <Image src={v.src} alt="" fill sizes="34vw" className="object-cover" style={{ objectPosition: v.position ?? '50% 50%' }} />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
