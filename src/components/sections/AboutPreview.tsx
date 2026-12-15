import type { ReactNode } from 'react'
import Link from 'next/link'
import { SITE } from '@/data/site'
import { MarkShape } from '@/components/ui/Brand'

const LINK = 'border-b border-ink/[.4] pb-1 text-ink transition-colors hover:border-resolved'

/**
 * A personal moment made of type, a signature and a slot for a real portrait.
 * The slot (`portrait`) already has its composition; no portrait is shown until a verified real photo is supplied.
 */
export function AboutPreview({ portrait }: { portrait: ReactNode }) {
  return (
    <section id="about-preview" className="paper-space px-5 pb-32 pt-12 sm:px-8 lg:px-12 lg:pb-44 lg:pt-20">
      <h2 className="sr-only">About Mohamed Ayman Esmail</h2>
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] lg:items-end lg:gap-24">
        <div className="order-2 max-w-[480px] lg:order-1">{portrait}</div>
        <div className="order-1 lg:order-2">
          <p className="text-[clamp(2.1rem,4.3vw,5.2rem)] font-semibold leading-[1.02] tracking-[-.048em] text-ink">
            Mechanical engineer based in Cairo, working on projects in Egypt, Saudi Arabia, Qatar, the UAE and the USA. I coordinate HVAC, chilled water and VRV systems in BIM so they arrive on site resolved.
          </p>
          <p className="mt-9 max-w-[640px] text-[1.05rem] leading-8 text-ink/[.72]">
            B.Sc. in Mechanical Engineering from Cairo University (2018–2023), Advanced BIM diploma from Kaitech Academy (2024). Co-founder of Swaed, a charitable organization, since 2016.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-9 gap-y-3 text-[1rem] font-semibold">
            <Link href={SITE.cv.onePage} target="_blank" rel="noreferrer" data-cursor-label="CV" className={LINK}>Download CV</Link>
            <Link href={SITE.social.linkedin} target="_blank" rel="noreferrer" className={LINK}>LinkedIn</Link>
            <Link href={SITE.social.behance} target="_blank" rel="noreferrer" className={LINK}>Behance</Link>
            <Link href="/about" className={LINK}>Full profile</Link>
          </div>
          <div className="mt-20 flex items-center gap-5 text-ink">
            <MarkShape className="h-16 w-auto" />
            <span className="text-[1.1rem] font-semibold tracking-[-.02em]">Mohamed Ayman Esmail</span>
          </div>
        </div>
      </div>
    </section>
  )
}
