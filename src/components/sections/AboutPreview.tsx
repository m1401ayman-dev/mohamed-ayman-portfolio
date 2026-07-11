import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SKILLS } from '@/data/site'

export function AboutPreview() {
  return (
    <Section id="about-preview" bg="ink">
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-28">
        <Reveal direction="left">
          <div className="eyebrow">About</div>
          <h2 className="sec-heading mb-8">
            Engineering <em>clarity</em>
            <br />
            from complexity
          </h2>
          <div className="body-copy max-w-[660px] space-y-6">
            <p>
              I don&apos;t just model buildings —{' '}
              <strong className="font-semibold text-white">
                I eliminate coordination failures before they reach the site.
              </strong>{' '}
              Every clash resolved in BIM saves days of rework and thousands in change orders.
            </p>
            <p>
              With <strong className="font-semibold text-white">3+ years</strong> delivering full-cycle HVAC
              solutions across medical cities, technology universities, luxury compounds, and landmark hotels — I
              bring the discipline of a senior consultant with the agility of a specialist.
            </p>
          </div>
          <Link href="/about" className="text-link mt-10">
            Read Full Story
          </Link>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <div className="premium-surface p-6 sm:p-8 lg:p-10">
            <div className="mb-9 flex items-end justify-between gap-6">
              <div className="eyebrow mb-0">Core Skills</div>
              <span className="kicker-number">Systems / 01</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="border border-white/[0.1] bg-black/[0.28] px-4 py-2.5 text-[0.63rem] font-bold uppercase tracking-[0.13em] text-white/[0.50] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.60] hover:bg-gold/[0.08] hover:text-gold2"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
