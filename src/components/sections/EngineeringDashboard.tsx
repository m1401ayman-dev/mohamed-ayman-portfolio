import { Activity, ClipboardCheck, GitBranch, Layers3, Ruler, Workflow } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const METRICS = [
  {
    icon: Ruler,
    value: '12,000+',
    label: 'm² Modeled Scope',
    detail: 'Capital Med basements and roof scope prepared for coordinated documentation.',
  },
  {
    icon: Layers3,
    value: 'HVAC · CHW · HWS',
    label: 'Systems Coordinated',
    detail: 'Air-side systems, chilled water, and heating water modeled with constructability in mind.',
  },
  {
    icon: ClipboardCheck,
    value: 'LOD 350–400',
    label: 'Delivery Level',
    detail: 'BIM output prepared for shop drawing extraction, review, and CAD documentation.',
  },
  {
    icon: GitBranch,
    value: 'Revit + CAD',
    label: 'Final Deliverables',
    detail: 'Coordinated Revit model, construction-ready views, and AutoCAD drawing exports.',
  },
]

const CAPABILITIES = [
  { label: 'HVAC BIM Modeling', level: 'Advanced', width: '92%' },
  { label: 'BIM Coordination', level: 'Advanced', width: '90%' },
  { label: 'Clash Detection', level: 'Advanced', width: '88%' },
  { label: 'Shop Drawings', level: 'Advanced', width: '91%' },
  { label: 'VRV Engineering', level: 'Strong', width: '84%' },
]

const WORKFLOW = ['Design Input', 'BIM Modeling', 'Coordination', 'Clash Detection', 'Shop Drawings', 'Delivery']

export function EngineeringDashboard() {
  return (
    <Section bg="ink" className="blueprint-depth" id="engineering-dashboard">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
        <Reveal direction="left">
          <div className="sticky top-32">
            <div className="eyebrow">Engineering Dashboard</div>
            <h2 className="sec-heading mb-7">
              Visual proof of <em>delivery</em>
            </h2>
            <p className="body-copy max-w-md">
              A concise snapshot of the engineering scale, delivery level, and workflow behind my HVAC BIM work —
              presented as project evidence, not decorative charts.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
            {METRICS.map((metric, index) => {
              const Icon = metric.icon
              return (
                <Reveal key={metric.label} delay={index * 0.04}>
                  <div className="premium-card h-full bg-black p-6 sm:p-7">
                    <div className="mb-8 flex items-center justify-between gap-5">
                      <span className="flex h-12 w-12 items-center justify-center border border-gold/[0.22] bg-gold/[0.055] text-gold">
                        <Icon size={22} strokeWidth={1.65} />
                      </span>
                      <span className="kicker-number">0{index + 1}</span>
                    </div>
                    <div className="mb-3 font-syne text-[1.35rem] font-extrabold leading-none tracking-[-0.055em] text-gold-gradient sm:text-[1.6rem]">
                      {metric.value}
                    </div>
                    <div className="mb-3 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white/[0.38]">
                      {metric.label}
                    </div>
                    <p className="text-[0.82rem] leading-[1.75] text-white/[0.46]">{metric.detail}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.14}>
            <div className="premium-surface p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="eyebrow mb-3">Capability Matrix</div>
                  <h3 className="font-syne text-[1.7rem] font-extrabold leading-none tracking-[-0.055em] text-white sm:text-[2.2rem]">
                    Practical BIM capability
                  </h3>
                </div>
                <span className="kicker-number">No percentage claims · visual confidence only</span>
              </div>
              <div className="space-y-5">
                {CAPABILITIES.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between gap-5">
                      <span className="text-[0.82rem] font-bold text-white/[0.74]">{item.label}</span>
                      <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.17em] text-gold/[0.84]">{item.level}</span>
                    </div>
                    <div className="h-2 overflow-hidden border border-white/[0.06] bg-white/[0.035]">
                      <div className="h-full bg-gradient-to-r from-[#8f7530] via-gold to-gold2" style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.18}>
        <div className="mt-16 premium-surface p-5 sm:p-7 lg:mt-20 lg:p-8">
          <div className="mb-7 flex items-center gap-3 text-gold">
            <Workflow size={20} strokeWidth={1.7} />
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.2em]">Workflow Snapshot</span>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-6">
            {WORKFLOW.map((step, index) => (
              <div key={step} className="relative premium-card bg-black p-5 md:min-h-[132px]">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-syne text-[1.25rem] font-extrabold tracking-[-0.06em] text-gold-gradient">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {index < WORKFLOW.length - 1 && (
                    <Activity className="hidden text-white/[0.18] md:block" size={16} strokeWidth={1.5} />
                  )}
                </div>
                <div className="text-[0.74rem] font-extrabold uppercase leading-relaxed tracking-[0.13em] text-white/[0.58]">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
