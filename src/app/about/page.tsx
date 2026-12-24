import Link from 'next/link'
import { EXPERIENCE, SITE, SKILLS } from '@/data/site'
import { PortraitSlot } from '@/components/ui/PortraitSlot'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About',
  description: 'Mohamed Ayman Esmail — HVAC & MEP BIM Engineer based in Cairo, working on projects in Egypt, Saudi Arabia, Qatar, the UAE and the USA. Mechanical engineering background, advanced BIM diploma, and full-cycle project delivery experience.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Intro />
      <Timeline />
      <Skills />
    </>
  )
}

function Intro() {
  return (
    <section className="paper-space paper-grid px-5 pb-20 pt-36 sm:px-8 lg:px-16 lg:pb-24 lg:pt-44">
      <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[.35fr_.65fr]">
        <div className="max-w-[460px] lg:sticky lg:top-32 lg:self-start">
          <PortraitSlot />
          <div className="mt-4 font-mono text-[.8rem] text-ink/[.66]">Mohamed Ayman Esmail · HVAC / MEP BIM · Cairo · Egypt · KSA · Qatar · UAE · USA</div>
        </div>
        <div>
          <h1 className="max-w-[980px] text-[clamp(3rem,7vw,7.4rem)] font-semibold leading-[.92] tracking-[-.065em] text-ink">
            Engineering systems should be coordinated, clear and buildable.
          </h1>
          <p className="mt-8 max-w-[760px] text-[1.05rem] leading-8 text-ink/[.68]">
            I am a Mechanical Engineer focused on HVAC BIM Engineering, BIM Coordination, Shop Drawings, Clash Detection and VRV/VRF systems — translating design intent into coordinated construction-ready deliverables.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={SITE.cv.onePage} target="_blank" className="ink-button">Download CV</Link>
            <Link href={SITE.social.linkedin} target="_blank" className="rounded-md border border-ink/[.20] px-5 py-3 text-[.9rem] font-semibold text-ink">LinkedIn profile</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section className="paper-space py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1480px] gap-12 px-5 sm:px-8 lg:grid-cols-[.38fr_.62fr] lg:px-16">
        <div>
          <div className="section-label mb-3">Experience</div>
          <h2 className="text-3xl font-semibold tracking-[-.04em] text-ink">Timeline</h2>
        </div>
        <div className="border-t border-ink/[.15]">
          {EXPERIENCE.map((exp) => (
            <div key={`${exp.years}-${exp.role}`} className="grid gap-3 border-b border-ink/[.15] py-6 sm:grid-cols-[150px_1fr]">
              <div className="font-mono text-[.75rem] text-resolved">{exp.years}</div>
              <div>
                <div className="text-[1.1rem] font-semibold text-ink">{exp.role}</div>
                <div className="mt-1 text-[.9rem] text-ink/[.66]">{exp.company}</div>
                {'url' in exp && <a href={exp.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-[.9rem] font-semibold text-ink underline decoration-resolved underline-offset-4">{exp.url.replace('https://', '')}</a>}
                <p className="mt-3 max-w-[720px] text-[.9rem] leading-7 text-ink/[.66]">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="model-space py-16">
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-16">
        <div className="section-label mb-5">Core skills</div>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <span key={skill} className="border border-paper/[.15] px-3 py-2 text-[.82rem] text-paper/[.66]">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
