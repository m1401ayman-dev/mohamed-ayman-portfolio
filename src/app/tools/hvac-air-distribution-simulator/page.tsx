'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Box,
  BarChart3,
  Copy,
  Expand,
  ExternalLink,
  FileOutput,
  Gauge,
  Grid3X3,
  Minimize,
  MousePointer2,
  Orbit,
  Ruler,
  ShieldAlert,
  TableProperties,
  Wind,
} from 'lucide-react'

const capabilities = [
  ['CAD-like layout', 'Multi-select, copy/paste, alignment, equal spacing, persistent dimensions and rotation handles.', MousePointer2],
  ['Manufacturer mode', 'Enter certified airflow/throw/pressure/NC data and interpolate only within the supplied range.', TableProperties],
  ['Advanced geometry', 'Rectangular, L-shaped and polygon coordination boundaries with columns, partitions, bulkheads, doors and windows.', Grid3X3],
  ['3D airflow studio', 'Orbit angle, section cut, occupied-zone plane, obstructions and animated supply-to-return paths.', Orbit],
  ['Transparent calculations', 'Neck velocity, face velocity, pressure, acoustic range, throw, spread and coverage with visible assumptions.', Gauge],
  ['Professional reports', 'Compact, full-technical and client-presentation report modes with schedules and methodology.', FileOutput],
]

const workflow = [
  'Define project, room geometry and design basis',
  'Place supply, return and exhaust terminals',
  'Coordinate positions with CAD-like dimensions',
  'Review heatmap, balance, comfort and warnings',
  'Apply manufacturer data where available',
  'Export plans, schedules, JSON and reports',
]

export default function SimulatorPage() {
  const [full, setFull] = useState(false)

  return (
    <>
      <section className="relative overflow-hidden bg-black px-5 pb-16 pt-36 sm:px-8 lg:px-16 lg:pt-44">
        <div className="technical-grid absolute inset-0 opacity-[0.12]" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="eyebrow">Engineering Automation · Portfolio Edition</div>
          <h1 className="max-w-6xl font-syne text-[clamp(2.8rem,6vw,6.5rem)] font-extrabold leading-[.9] tracking-[-.075em] text-white">
            AirGrid Pro <em className="text-gold-gradient">v5</em>
          </h1>
          <p className="body-copy mt-7 max-w-3xl">
            A preliminary HVAC air-distribution and coordination studio for diffuser layout, occupied-zone airflow assessment, manufacturer-data studies and professional reporting.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#launch" className="bg-gold px-5 py-3 font-syne text-[.68rem] font-extrabold uppercase tracking-[.15em] text-black">
              Launch Tool
            </a>
            <a href="/tools/hvac-air-distribution-simulator-pro.html" target="_blank" className="inline-flex items-center gap-2 border border-white/[.14] px-5 py-3 font-syne text-[.68rem] font-extrabold uppercase tracking-[.15em] text-white/[.72]">
              Open New Tab <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <div className="eyebrow">Technical Overview</div>
            <h2 className="sec-heading mb-6">Engineering judgement supported by a traceable workflow.</h2>
            <p className="body-copy">
              AirGrid Pro combines empirical throw relationships, room-wide velocity-field visualization, outlet geometry, pressure-balance checks, coordination dimensions and user-entered manufacturer performance data.
            </p>
            <div className="mt-8 border border-amber-400/25 bg-amber-400/[.06] p-5">
              <div className="mb-2 flex items-center gap-2 font-syne text-sm font-bold text-amber-300"><ShieldAlert size={18} />Design limitation</div>
              <p className="text-[.78rem] leading-7 text-white/[.48]">
                This is not certified CFD, final manufacturer selection, commissioning analysis or a substitute for engineer approval. Non-rectangular heatmaps remain preliminary bounded approximations.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map(([title, text, Icon], i) => {
              const FeatureIcon = Icon as typeof Wind
              return (
                <div key={String(title)} className="premium-card bg-black p-5">
                  <FeatureIcon className="text-gold" size={21} />
                  <span className="kicker-number mt-4 block">{String(i + 1).padStart(2, '0')}</span>
                  <div className="mt-3 font-syne text-sm font-bold text-white">{String(title)}</div>
                  <p className="mt-2 text-[.76rem] leading-7 text-white/[.46]">{String(text)}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="launch" className={full ? 'fixed inset-0 z-[1000] bg-black p-2' : 'bg-black px-3 py-12 sm:px-6 lg:px-10'}>
        <div className={full ? 'h-full' : 'mx-auto max-w-[1500px]'}>
          <div className="mb-3 flex items-center justify-between gap-4">
            <div>
              <div className="text-[.66rem] font-extrabold uppercase tracking-[.18em] text-white/[.42]">Interactive workspace</div>
              <div className="mt-1 text-xs text-white/[.28]">AirGrid Pro v5 · Single-file offline engineering application</div>
            </div>
            <button onClick={() => setFull(!full)} className="inline-flex items-center gap-2 border border-white/[.14] px-4 py-2 text-[.65rem] font-bold uppercase tracking-[.12em] text-white/[.72]">
              {full ? <Minimize size={15} /> : <Expand size={15} />} {full ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
          <iframe title="AirGrid Pro v5" src="/tools/hvac-air-distribution-simulator-pro.html" className="h-[78vh] min-h-[720px] w-full border border-white/[.12] bg-[#0b1420]" allow="fullscreen" />
        </div>
      </section>

      <section className="bg-ink px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="eyebrow">Engineering Workflow</div>
              <h2 className="sec-heading mb-7">From room basis to coordinated deliverable.</h2>
              <div className="space-y-3">
                {workflow.map((item, i) => (
                  <div key={item} className="flex gap-4 border-b border-white/[.08] pb-3 text-sm leading-7 text-white/[.56]">
                    <span className="font-mono text-gold">{String(i + 1).padStart(2, '0')}</span>{item}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="eyebrow">Product Scope</div>
              <h2 className="sec-heading mb-6">Built for early design, coordination and technical communication.</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  [Ruler, 'Persistent dimensions'],
                  [Copy, 'Multi-outlet editing'],
                  [BarChart3, 'Comfort heatmaps'],
                  [Box, 'Room features in 3D'],
                ].map(([Icon, label]) => {
                  const ItemIcon = Icon as typeof Ruler
                  return <div key={String(label)} className="border border-white/[.09] bg-black p-4 text-sm text-white/[.66]"><ItemIcon className="mb-3 text-gold" size={20} />{String(label)}</div>
                })}
              </div>
              <Link href="/projects/hvac-air-distribution-simulator" className="mt-8 inline-flex items-center gap-2 text-link">
                View development case study <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-2">
          <div>
            <div className="eyebrow">Built by Mohamed Ayman</div>
            <h2 className="sec-heading mb-6">HVAC knowledge translated into engineering automation.</h2>
            <p className="body-copy">The tool reflects practical experience in HVAC design, BIM coordination, shop drawings and technical sales, with a focus on traceability rather than false precision.</p>
          </div>
          <div>
            <div className="eyebrow">Current engineering limits</div>
            <ul className="space-y-3 text-sm leading-7 text-white/[.52]">
              <li>Heatmaps use empirical velocity-field approximation, not CFD.</li>
              <li>L-shaped and polygon boundaries support coordination visualization; their numerical field remains bounded by the room domain.</li>
              <li>Manufacturer calculations depend entirely on user-entered certified data.</li>
              <li>Acoustic and pressure values remain estimates unless replaced with catalog points.</li>
            </ul>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-link">Discuss an engineering workflow <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
