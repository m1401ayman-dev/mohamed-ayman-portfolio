'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { CoordinationMetric, Project } from '@/types/project'
import { placeLabel } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function metricsFor(project: Project): CoordinationMetric[] {
  if (project.coordinationSnapshot?.length) return project.coordinationSnapshot
  return [
    { value: project.meta.scale ?? 'BIM scope', label: 'Project scale', note: placeLabel(project.meta) },
    { value: project.tags.slice(0, 2).join(' · ') || 'MEP', label: 'Core scope', note: 'Primary systems and tools used on this project' },
    { value: project.meta.status === 'completed' ? 'Completed' : 'In progress', label: 'Project status', note: 'As listed in the portfolio' },
    { value: project.meta.year, label: 'Year', note: project.meta.country },
  ]
}

export function CoordinationSnapshot({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null)
  const metrics = metricsFor(project)
  const flow = project.slug === 'capital-med'
    ? ['Model', 'Coordinate', 'Detect clashes', 'Resolve', 'Document', 'Deliver']
    : ['Review', 'Model', 'Coordinate', 'Document', 'Validate', 'Deliver']

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const line = root.current?.querySelector<HTMLElement>('[data-flow-line]')
    const steps = gsap.utils.toArray<HTMLElement>('[data-flow-step]', root.current)
    if (!line) return
    gsap.set(line, { scaleX: 0, transformOrigin: '0 50%' })
    gsap.set(steps, { autoAlpha: 0, y: 10 })
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: line, start: 'top 85%', once: true } })
    tl.to(line, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0)
      .to(steps, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.18 }, 0.1)
    return () => { tl.scrollTrigger?.kill(); tl.kill() }
  }, { scope: root })

  return (
    <section ref={root} id="snapshot" className="scroll-mt-28 border-b border-ink/[.15] py-16">
      <div className="section-label mb-4">Coordination snapshot</div>
      <h2 className="max-w-[820px] text-[clamp(2rem,4vw,4.2rem)] font-semibold leading-[.98] tracking-[-.05em] text-ink">Project data at a glance</h2>
      <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="border-t border-ink/[.2] pt-5">
            <dt className="font-mono text-[.78rem] text-ink/[.66]">{metric.label}</dt>
            <dd className="mt-3 text-[clamp(1.6rem,2.6vw,2.6rem)] font-semibold leading-[1.02] tracking-[-.04em] text-ink">{metric.value}</dd>
            <dd className="mt-2 text-[.9rem] leading-6 text-ink/[.7]">{metric.note}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-14">
        <div className="mb-5 font-mono text-[.78rem] text-ink/[.66]">Delivery flow</div>
        <div className="relative">
          <div data-flow-line className="absolute left-0 right-0 top-[7px] h-px bg-resolved" />
          <ol className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {flow.map((step, i) => (
              <li key={step} data-flow-step className="pr-4">
                <span className="mb-4 block h-[15px] w-[15px] border-2 border-resolved bg-paper" />
                <span className="font-mono text-[.75rem] text-ink/[.74]">{String(i + 1).padStart(2, '0')}</span>
                <span className="mt-1 block text-[1.05rem] font-semibold tracking-[-.02em] text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
