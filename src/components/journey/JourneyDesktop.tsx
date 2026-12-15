'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export type Beat = { id: string; in: number; out: number; pos: 'hero' | 'title' | 'metric' | 'note' | 'label' | 'chapter' | 'handoff'; children: React.ReactNode }

const POS: Record<Beat['pos'], string> = {
  hero: 'left-[3vw] bottom-[9svh] max-w-[80vw]',
  title: 'left-[3vw] bottom-[9svh] max-w-[60vw]',
  metric: 'left-[3vw] bottom-[11svh] max-w-[52vw]',
  note: 'right-[3vw] top-[14svh] max-w-[30vw] text-right',
  label: 'left-[3vw] top-[12svh]',
  chapter: 'left-[3vw] top-[13svh]',
  handoff: 'left-1/2 top-1/2 text-center',
}

/**
 * Act I on desktop: a tall scroll track with one sticky viewport. The canvas and every text beat read the same
 * smoothed progress value inside one rAF loop, so no two timelines ever own the same property.
 */
export function JourneyDesktop({ beats }: { beats: Beat[] }) {
  const track = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const gl = useRef<HTMLCanvasElement>(null)
  const poster = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!matchMedia('(min-width:1024px) and (prefers-reduced-motion: no-preference)').matches) return
    let raf = 0, stopped = false, cur = 0, shown = false
    const cleanups: (() => void)[] = []
    ;(async () => {
      const eng = await import('./journeyEngine')
      const hero = await eng.loadHero()
      if (stopped || !canvas.current || !track.current) return
      let data: Partial<import('./journeyEngine').Ctx> = { hero: hero.hero }
      let keys = eng.buildKeys(() => hero.z4)
      const loadRest = () => eng.loadRest().then(rest => {
        if (stopped) return
        data = { ...data, ...rest }
        const floors = ['Bas-2', 'Bas-1', 'Garden', 'GND', '1ST', '2ND', '3RD', '4TH', '5TH', 'Roof']
        keys = eng.buildKeys(n => rest.lpFloorZ[floors.indexOf(n)] ?? 24, rest.c4, rest.hdr, rest.o2)
      }).catch(() => {})
      // the hero only needs its own floor; the rest of Act I arrives while the visitor reads the name
      // real geometry for La Plaza: 4th floor first (the hero), then the rest of the building
      let mesh: Awaited<ReturnType<typeof import('./meshLayer')['createMeshLayer']>> | null = null
      import('./meshLayer').then(async ml => {
        if (!gl.current) return
        const m = await ml.createMeshLayer(gl.current); if (stopped) { m.dispose(); return }
        m.size(innerWidth, innerHeight); await m.load('4TH'); if (stopped) { m.dispose(); return }
        mesh = m; gl.current.style.opacity = '1'
        cleanups.push(() => m.dispose())
        for (const st of ['5TH', '3RD', 'Roof', '2ND', '1ST', 'Bas-2', 'Garden', 'Bas-1', 'GND']) { if (stopped) return; await m.load(st) }
      }).catch(() => {})
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
      if (idle) idle(loadRest); else setTimeout(loadRest, 800)
      const cv = canvas.current, c = cv.getContext('2d')!, el = track.current
      const beatsEls = Array.from(el.querySelectorAll<HTMLElement>('[data-beat]'))
      const size = () => { const dpr = Math.min(devicePixelRatio, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); mesh?.size(innerWidth, innerHeight) }
      size(); addEventListener('resize', size); cleanups.push(() => removeEventListener('resize', size))
      const t0 = performance.now()
      const loop = () => {
        raf = requestAnimationFrame(loop)
        const r = el.getBoundingClientRect(), span = r.height - innerHeight
        const target = Math.min(1, Math.max(0, -r.top / Math.max(1, span)))
        cur += (target - cur) * 0.14; if (Math.abs(target - cur) < 1e-4) cur = target
        if (r.bottom < -50 || r.top > innerHeight + 50) return
        const s = eng.sample(keys, cur)
        const frame = { x: innerWidth * .27, y: innerHeight * .12, w: innerWidth * (1 - .27 - .025), h: innerHeight * (1 - .12 - .07) }
        const tt = (performance.now() - t0) / 1000
        if (mesh) { if (s.lpA > 0.01) mesh.render(s, tt); else mesh.clear() }
        if (mesh) { const mf = new Set<number>(); ['Bas-2', 'Bas-1', 'Garden', 'GND', '1ST', '2ND', '3RD', '4TH', '5TH', 'Roof'].forEach((n, i) => { if (mesh!.has(n)) mf.add(i) }); data.meshFloors = mf }
        eng.draw(c, innerWidth, innerHeight, s, data, tt, frame)
        if (!shown) { shown = true; cv.style.opacity = '1'; if (poster.current) poster.current.style.opacity = '0' }
        for (const b of beatsEls) {
          const i = Number(b.dataset.in), o = Number(b.dataset.out), fade = 0.012
          const a = Math.max(0, Math.min(1, (cur - i) / fade, (o - cur) / fade))
          b.style.opacity = String(a); b.style.transform = `translate3d(0,${(1 - a) * 18}px,0)`; b.style.visibility = a > 0.001 ? 'visible' : 'hidden'
        }
      }
      loop()
    })()
    return () => { stopped = true; cancelAnimationFrame(raf); cleanups.forEach(f => f()) }
  }, [])

  // Act I is long by design; visitors who came for the project list can jump straight past it.
  const skip = () => {
    const target = document.getElementById('featured-projects')
    if (!target) return
    const lenis = (window as Window & { __atlasLenis?: { scrollTo: (t: HTMLElement, o?: { immediate?: boolean }) => void } }).__atlasLenis
    if (lenis) lenis.scrollTo(target, { immediate: true }); else target.scrollIntoView()
  }

  return (
    <div ref={track} className="relative h-[850svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink">
        <button type="button" onClick={skip} className="absolute bottom-[4svh] right-[3vw] z-20 inline-flex items-center gap-2 rounded-full border border-paper/[.3] bg-ink/[.6] px-5 py-2.5 text-[.9rem] font-semibold text-paper backdrop-blur transition-colors hover:border-paper hover:bg-paper hover:text-ink">
          Skip to projects <span aria-hidden="true">↓</span>
        </button>
        <div ref={poster} className="absolute inset-0 transition-opacity duration-700">
          <Image src="/images/journey/hero-fragment.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-80" />
        </div>
        <canvas ref={gl} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
        {beats.map((b, i) => (
          <div key={b.id} data-beat data-in={b.in} data-out={b.out} className={`absolute z-10 ${POS[b.pos]}`} style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? 'visible' : 'hidden' }}>
            {b.children}
          </div>
        ))}
      </div>
    </div>
  )
}
