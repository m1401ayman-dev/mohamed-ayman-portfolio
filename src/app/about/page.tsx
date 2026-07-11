import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SKILLS, EXPERIENCE, SOFTWARE_ITEMS, SITE } from '@/data/site'
import { buildMetadata } from '@/lib/seo'
import { Button } from '@/components/ui/Button'

export const metadata = buildMetadata({
  title: 'About',
  description:
    'Mohamed Ayman Esmail — HVAC & BIM Engineer based in Cairo, Egypt. Mechanical engineering background, advanced BIM diploma, and full-cycle project delivery experience.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Section className="blueprint-depth pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="black">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-28">
          <Reveal direction="left">
            <div className="eyebrow">About</div>
            <h1 className="sec-heading mb-8">
              Engineering <em>clarity</em>
              <br />
              from complexity
            </h1>
            <div className="body-copy max-w-[680px] space-y-6">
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
              <p>
                My <span className="font-semibold text-gold">zero-clash delivery</span> on the Technology University
                BIM model (Health Care and Mechanical faculties, full MEP coordination) defines the standard I hold
                every project to.
              </p>
              <p>
                Currently completing an <strong className="font-semibold text-white">Advanced BIM Diploma</strong> at
                Kaitech Academy — expanding into 4D scheduling, 5D cost, 6D sustainability, and 7D facilities
                management.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3.5">
              <Button href={SITE.cv.onePage} target="_blank" className="min-w-[180px]">
                Download CV
              </Button>
              <Button href={SITE.social.linkedin} target="_blank" variant="ghost" className="min-w-[180px]">
                LinkedIn Profile
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-[0.63rem] font-bold uppercase tracking-[0.13em] text-white/[0.48] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.60] hover:bg-gold/[0.08] hover:text-gold2"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="premium-surface p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex items-end justify-between gap-6">
                <div className="eyebrow mb-0">Experience</div>
                <span className="kicker-number">Timeline</span>
              </div>
              <div className="divide-y divide-white/[0.08]">
                {EXPERIENCE.map((exp, i) => (
                  <div key={i} className="grid grid-cols-[96px_1fr] gap-5 py-8 first:pt-0 last:pb-0 sm:grid-cols-[128px_1fr]">
                    <div className="pt-0.5 text-[0.64rem] font-extrabold uppercase leading-relaxed tracking-[0.15em] text-gold">
                      {exp.years}
                    </div>
                    <div>
                      <div className="mb-1.5 font-syne text-[1.04rem] font-bold leading-tight tracking-[-0.025em] text-white">
                        {exp.role}
                      </div>
                      <div className="mb-3.5 text-[0.78rem] text-white/[0.38]">{exp.company}</div>
                      <div className="text-[0.84rem] leading-[1.78] text-white/[0.44]">{exp.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section bg="ink">
        <Reveal>
          <div className="mb-14 max-w-4xl lg:mb-16">
            <div className="eyebrow">Software</div>
            <h2 className="sec-heading">
              Tools &amp; <em>technology</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {SOFTWARE_ITEMS.map((sw, i) => (
            <Reveal key={sw.name} delay={(i % 5) * 0.05}>
              <div className="premium-card group h-full bg-black px-5 py-9 text-center sm:px-6 sm:py-11">
                <div className="mb-5 text-[1.9rem] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                  {sw.icon}
                </div>
                <div className="mb-2 font-syne text-[0.72rem] font-bold uppercase tracking-[0.13em] text-white">
                  {sw.name}
                </div>
                <div className="text-[0.61rem] uppercase tracking-[0.14em] text-white/[0.32]">{sw.type}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
