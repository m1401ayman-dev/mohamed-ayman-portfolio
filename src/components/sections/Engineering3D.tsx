import Image from 'next/image'
import { Engineering3DGate } from './engineering3d/Engineering3DGate'

const SYSTEMS = [
  { key: 'supply', label: 'Supply Air', color: '#2BB3D9' },
  { key: 'return', label: 'Return Air', color: '#D9822B' },
  { key: 'exhaust', label: 'Exhaust Air', color: '#D9B52B' },
]

/**
 * One controlled 3D moment between Selected Projects and Services: a real Revit-exported HVAC model
 * (supply, return and exhaust ductwork, independently modeled and coordinated in the same building space —
 * see BIM_3D_ASSET_AUDIT.md) presented as one coordinated system, not an equipment showcase. The heading,
 * description and the system list below are always server-rendered — a visitor with JS disabled, a slow
 * connection, or a constrained device sees exactly this, with the static poster image (rendered from the
 * same production model, in its fully-coordinated state) as the visual. `Engineering3DGate` (client,
 * dynamically loaded) is the only enhancement layer; it never carries information this section doesn't
 * already state in plain text — system names appear as real text here, not only as color in the scene.
 *
 * No project name, client, or building identity is attached to this model, so none is claimed (see the
 * audit doc) — the section stays deliberately generic: real BIM work, unverified project attribution.
 *
 * The stable `h-svh` height here is set before any JS runs, so mounting the live scene later causes no
 * layout shift. `#bim-engineering` / `#bim-stage` / `#bim-label-title` / `#bim-label-note` /
 * `#bim-legend-{system}` are looked up by id from the lazily loaded engine module
 * (`engineering3d/bimEngine.ts`) rather than threaded through as refs, matching this component's simplicity
 * as a Server Component.
 */
export function Engineering3D() {
  return (
    <section id="bim-engineering" className="relative bg-ink text-paper">
      <div id="bim-stage" className="relative h-svh min-h-[560px] overflow-hidden">
        <Image
          src="/images/bim-poster.jpg"
          alt="A coordinated HVAC BIM model showing supply, return and exhaust duct systems modeled in Revit"
          fill
          sizes="100vw"
          quality={82}
          className="object-cover"
        />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-ink/[.82] via-ink/[.08] to-transparent" />

        {/* One label at a time (decorative, aria-hidden) — the real system names are the <ul> below, always in the DOM. */}
        <span id="bim-label-title" aria-hidden="true" style={{ visibility: 'hidden' }} className="absolute left-[7vw] top-[30svh] z-[6] text-[.9rem] font-medium uppercase tracking-[.16em] text-paper/[.92]" />
        <span id="bim-label-note" aria-hidden="true" style={{ visibility: 'hidden' }} className="absolute left-[7vw] top-[calc(30svh+1.9rem)] z-[6] max-w-[280px] text-[.85rem] leading-6 text-paper/[.68]" />

        {/* A tiny, always-visible system key — not a recreation of the removed Legend section. */}
        <div className="absolute right-[6vw] top-32 z-[6] flex flex-col gap-2.5 sm:top-[9svh]">
          {SYSTEMS.map((s) => (
            <span key={s.key} id={`bim-legend-${s.key}`} className="flex items-center gap-2 text-[.78rem] font-medium uppercase tracking-[.1em] text-paper/[.4] transition-opacity duration-500">
              <span className="h-[7px] w-[7px] rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </div>

        <Engineering3DGate />

        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16">
          <p className="mb-3 text-[.95rem] text-paper/[.72]">Real Revit model</p>
          <h2 className="text-[clamp(2.4rem,6vw,5.6rem)] font-semibold uppercase leading-[.92] tracking-[-.05em]">Coordinated in 3D</h2>
          <p className="mt-4 max-w-[560px] text-[1.05rem] leading-7 text-paper/[.82]">Supply, return and exhaust — three real HVAC systems exported from Revit and presented as one coordinated BIM model.</p>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[.9rem] text-paper/[.72]">
            {SYSTEMS.map((s) => <li key={s.key}>{s.label}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
