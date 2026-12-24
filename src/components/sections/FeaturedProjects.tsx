'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getProjectBySlug } from '@/data/projects'
import { CATEGORY_LABELS } from '@/data/site'
import { Arrow } from '@/components/ui/Arrow'
import { useNearViewport } from '@/lib/useNearViewport'
import type { Project } from '@/types/project'

// Capital Med and Al-Demerdash already have scenes above. These five lead with Mohamed's own drawings and models
// (never the architect's renders), each with one figure from its project files.
const FEATURED: { slug: string; image: string; alt: string; metric: string }[] = [
  { slug: 'rsg-turtle-bay-school', image: 'rsg', alt: 'Mechanical model of the school: ducts, chilled water, drainage and fire protection piping', metric: '588 MEP sheets revised at LOD 500' },
  { slug: 'qatar-residential-mep-shop-drawings', image: 'qatar', alt: 'Basement car park exhaust shop drawing', metric: '279 shop drawing sheets across 8 MEP trades' },
  { slug: 'skh-office-hq-riyadh', image: 'riyadh', alt: 'Duct layout for the open hall and offices', metric: 'About 40 ducted split units and 217 sprinklers' },
  { slug: 'abu-dhabi-private-palace-hvac', image: 'palace', alt: 'First-floor air-conditioning shop drawing around the central atrium', metric: 'Two floors of AC shop drawings, revision 02' },
  { slug: 'midlane', image: 'midlane', alt: 'Fourth-floor VRV plan: refrigerant piping and indoor units', metric: '64 VRV systems, 111 outdoor units' },
]
type FeaturedItem = { project: Project; image: string; alt: string; metric: string }
const metaLine = (p: Project) => `${CATEGORY_LABELS[p.category]} · ${p.meta.location} · ${p.meta.year}`

function ProjectImage({ item, sizes, quality, portrait = false }: { item: FeaturedItem; sizes: string; quality: number; portrait?: boolean }) {
  const src = `/images/projects-home/${item.image}`
  const motion = 'object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]'
  if (!portrait) return <Image src={`${src}.webp`} alt={item.alt} fill sizes={sizes} quality={quality} className={motion} />
  // Phones get a 4:5 crop of the drawing; from sm up the card is landscape.
  return (
    <>
      <Image src={`${src}-m.webp`} alt={item.alt} fill sizes={sizes} quality={quality} className={`${motion} sm:hidden`} />
      <Image src={`${src}.webp`} alt="" fill sizes={sizes} quality={quality} className={`${motion} hidden sm:block`} />
    </>
  )
}

/**
 * Selected projects: one giant drawing or model view, names down the side. Scroll only SELECTS the active project
 * (and snaps to it); each change is a timed transition of about 0.65 s:
 *   old image: moves back (scale 1 to .97, dimmer, a little sideways); new image: enters from depth (scale 1.04 to 1),
 *   a clip reveal with a small horizontal move; the title changes with masked vertical motion (old up and out, new up and in).
 * Inside a hold the picture drifts by at most +-3%.
 */
export function FeaturedProjects() {
  const items = FEATURED.flatMap(({ slug, ...rest }): FeaturedItem[] => {
    const project = getProjectBySlug(slug)
    return project ? [{ project, ...rest }] : []
  })
  const [root, near] = useNearViewport<HTMLElement>()
  // Only the active image and the next one are mounted on desktop; the others load when they are about to be needed.
  const [mounted, setMounted] = useState(2)

  // The actual GSAP/ScrollTrigger construction lives in motion/projectsMotion.ts and is fetched only once
  // this section is near the viewport (see useNearViewport), instead of being part of the initial bundle.
  useEffect(() => {
    if (!near) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    let revert = () => {}
    import('./motion/projectsMotion')
      .then(({ setupProjectsMotion }) => {
        if (cancelled || !root.current) return
        revert = setupProjectsMotion(root.current, setMounted)
      })
      .catch((err) => console.error('[projects] motion module failed to load', err))
    return () => { cancelled = true; revert() }
  }, [near, root])

  return (
    <section ref={root} id="featured-projects" className="relative bg-ink text-paper">
      {/* DESKTOP: one giant image, names on the side */}
      <div className="hidden lg:motion-safe:block">
        <div data-stage className="relative h-svh min-h-[640px] overflow-hidden">
          <h2 className="absolute left-[3vw] top-[12svh] z-10 text-[.95rem] font-normal text-paper/[.7]">Selected work</h2>
          <div className="absolute bottom-[7svh] left-[3vw] z-10 w-[22vw] pl-4">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-paper/[.14]"><div data-pline className="h-full w-px bg-resolved" /></div>
            <ol className="space-y-1">
              {items.map(({ project: p }) => (
                <li key={p.slug} data-pname className="text-[clamp(1.5rem,2.5vw,3.2rem)] font-semibold leading-[1.08] tracking-[-.04em]">
                  <Link href={`/projects/${p.slug}`} data-cursor-label="View project" className="block">{p.shortName}</Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="absolute bottom-[7svh] left-[27vw] right-[2.5vw] top-[12svh] overflow-hidden">
            {items.map(({ project: p, ...item }, i) => (
              <Link key={p.slug} data-layer href={`/projects/${p.slug}`} tabIndex={-1} data-cursor-label="View project" style={{ visibility: i === 0 ? 'visible' : 'hidden' }} className="group absolute inset-0 block overflow-hidden">
                <div data-img className="absolute inset-x-0 -bottom-[4%] -top-[4%] will-change-transform">{i < mounted && <ProjectImage item={{ project: p, ...item }} sizes="71vw" quality={88} />}</div>
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,30,43,0)_48%,rgba(15,30,43,.86)_82%,rgba(15,30,43,.94))]" />
                <div className="absolute inset-x-6 bottom-4 overflow-hidden pb-1">
                  <div data-pcap className="flex items-end justify-between gap-6 text-paper">
                    <div>
                      <div className="text-[clamp(1.9rem,3.2vw,3.8rem)] font-semibold leading-[1.02] tracking-[-.045em]">{p.shortName}</div>
                      <div className="mt-2 text-[1.12rem] font-medium">{item.metric}</div>
                      <div className="mt-1 text-[.98rem] text-paper/[.86]">{metaLine(p)}</div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 pb-1 font-semibold">View project <Arrow /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE + REDUCED MOTION: stacked, portrait crops */}
      <div className="block px-5 py-20 sm:px-8 lg:motion-safe:hidden">
        <h2 className="mb-8 text-[.95rem] font-normal text-paper/[.7]">Selected work</h2>
        <div className="space-y-10">
          {items.map(({ project: p, ...item }) => (
            <Link key={p.slug} data-mcard href={`/projects/${p.slug}`} className="group relative block aspect-[4/5] overflow-hidden sm:aspect-[16/11]">
              <ProjectImage item={{ project: p, ...item }} sizes="100vw" quality={85} portrait />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,30,43,0)_38%,rgba(15,30,43,.86)_72%,rgba(15,30,43,.94))]" />
              <div className="absolute inset-x-5 bottom-5">
                <div className="text-[clamp(2.2rem,10vw,4.4rem)] font-semibold leading-[.92] tracking-[-.05em]">{p.shortName}</div>
                <div className="mt-3 text-[1.02rem] font-medium">{item.metric}</div>
                <div className="mt-1 text-[.9rem] text-paper/[.82]">{metaLine(p)}</div>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/projects" className="mt-10 inline-flex items-center gap-2 border-b border-resolved pb-1 font-semibold">All projects <Arrow /></Link>
      </div>
    </section>
  )
}
