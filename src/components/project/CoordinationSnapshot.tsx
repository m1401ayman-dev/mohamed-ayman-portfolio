import { ClipboardList, Layers3, PenTool, Route, ScanSearch, Wrench } from 'lucide-react'
import type { Project } from '@/types/project'
import { Reveal } from '@/components/ui/Reveal'

const ICONS = [Layers3, Route, ScanSearch, PenTool, ClipboardList, Wrench]

export function CoordinationSnapshot({ project }: { project: Project }) {
  const snapshot = project.slug === 'capital-med'
    ? [
        { value: '12,000+', label: 'm² coordinated scope', note: 'Basement 1, Basement 2, and roof service areas' },
        { value: 'HVAC', label: 'Air-side systems', note: 'Duct routing, air distribution, and service-zone coordination' },
        { value: 'CHW/HWS', label: 'Hydronic networks', note: 'Chilled water and heating water piping modeled for documentation' },
        { value: 'Revit + CAD', label: 'Final delivery', note: 'Coordinated model and shop drawing exports' },
      ]
    : [
        { value: project.meta.scale || 'BIM', label: 'Project scale', note: project.overview },
        { value: project.tags.slice(0, 2).join(' · ') || 'MEP', label: 'Core scope', note: 'Primary systems and tools used on this project' },
        { value: project.meta.status === 'completed' ? 'Complete' : 'Active', label: 'Project status', note: 'Current delivery status as listed in the portfolio' },
        { value: project.meta.country, label: 'Market', note: `${project.meta.location}, ${project.meta.country}` },
      ]

  const flow = project.slug === 'capital-med'
    ? ['Model', 'Coordinate', 'Detect Clashes', 'Resolve', 'Document', 'Deliver']
    : ['Review', 'Model', 'Coordinate', 'Document', 'Validate', 'Deliver']

  return (
    <div className="mt-16 lg:mt-20">
      <Reveal>
        <div className="mb-10 max-w-4xl">
          <div className="eyebrow">Coordination Snapshot</div>
          <h2 className="sec-heading mb-7">
            Project data, <em>visually</em>
          </h2>
          <p className="body-copy max-w-[680px]">
            A concise visual summary of scale, systems, and delivery logic — designed to help clients understand the
            engineering value behind the drawings quickly.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4 lg:gap-4">
        {snapshot.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.04}>
            <div className="premium-card h-full bg-black p-6 sm:p-7">
              <div className="mb-7 flex items-center justify-between gap-4">
                <span className="kicker-number">0{index + 1}</span>
                <span className="h-px w-10 bg-gold/[0.52]" />
              </div>
              <div className="mb-3 font-syne text-[1.45rem] font-extrabold leading-none tracking-[-0.06em] text-gold-gradient">
                {item.value}
              </div>
              <div className="mb-3 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-white/[0.38]">
                {item.label}
              </div>
              <p className="text-[0.8rem] leading-[1.75] text-white/[0.45]">{item.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.16}>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-6 lg:gap-4">
          {flow.map((step, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <div key={step} className="premium-card bg-ink2 p-5">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <Icon size={18} strokeWidth={1.65} className="text-gold" />
                  <span className="kicker-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="text-[0.68rem] font-extrabold uppercase leading-relaxed tracking-[0.14em] text-white/[0.54]">
                  {step}
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>
    </div>
  )
}
