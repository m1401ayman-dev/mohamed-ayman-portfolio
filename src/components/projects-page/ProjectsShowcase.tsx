'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/ui/Arrow'

export type ShowcaseItem = { slug: string; title: string; role: string; metric?: string; place: string; image: string; alt: string; focus?: string; dim?: boolean }

/**
 * One project at a time, its own work rising from the bottom of the screen like a horizon.
 * Previous/next sit at the sides as small previews. Arrows, swipe and keys all move it; nothing autoplays.
 * The same projects are listed in plain HTML in the index below, so nothing is hidden behind the carousel.
 */
export function ProjectsShowcase({ items }: { items: ShowcaseItem[] }) {
  const [i, setI] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [dir, setDir] = useState<1 | -1>(1)
  const [touched, setTouched] = useState(false)
  const root = useRef<HTMLElement>(null)
  const n = items.length
  const go = useCallback((d: 1 | -1) => { setTouched(true); setDir(d); setPrev(i); setI((i + d + n) % n) }, [i, n])
  const jump = (k: number) => { if (k === i) return; setTouched(true); setDir(k > i ? 1 : -1); setPrev(i); setI(k) }

  useEffect(() => { if (prev === null) return; const t = setTimeout(() => setPrev(null), 1100); return () => clearTimeout(t) }, [prev])
  useEffect(() => {
    const el = root.current; if (!el) return
    const key = (e: KeyboardEvent) => {
      const r = el.getBoundingClientRect(); if (r.bottom < innerHeight * 0.4 || r.top > innerHeight * 0.6) return
      if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1)
    }
    let x0: number | null = null, y0 = 0
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY } }
    const up = (e: PointerEvent) => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1) }
    addEventListener('keydown', key); el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up)
    return () => { removeEventListener('keydown', key); el.removeEventListener('pointerdown', down); el.removeEventListener('pointerup', up) }
  }, [go])

  const cur = items[i], L = items[(i - 1 + n) % n], R = items[(i + 1) % n]
  const pad = (v: number) => String(v).padStart(2, '0')
  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured projects" className="relative h-svh min-h-[640px] overflow-hidden bg-ink text-paper">
      {/* the horizon: the leaving project sinks, the next one rises */}
      {items.map((it, k) => {
        const state = k === i ? 'in' : k === prev ? 'out' : 'off'
        return (
          <div key={it.slug} aria-hidden={k !== i} data-state={state} data-dir={dir}
            className="showcase-plane pointer-events-none absolute inset-x-0 bottom-0 h-[78%] [mask-image:linear-gradient(to_bottom,transparent,black_22%)]">
            <Image src={it.image} alt={k === i ? it.alt : ''} fill sizes="100vw" priority={k === 0} className={`object-cover ${it.dim ? 'opacity-55' : ''}`} style={{ objectPosition: it.focus ?? '50% 70%' }} />
          </div>
        )
      })}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_30%,rgba(15,30,43,.94),rgba(15,30,43,.78)_45%,rgba(15,30,43,0)_85%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1200px] flex-col items-center px-6 pt-[calc(84px+5svh)] text-center">
        <p className="text-[.95rem] text-paper/[.66]" aria-live="polite">{pad(i + 1)} / {pad(n)} · {cur.place}</p>
        <div className="mt-3 overflow-hidden pb-2">
          <h2 key={cur.slug} className="showcase-title text-[clamp(3.4rem,9vw,9.5rem)] [text-shadow:0_2px_24px_rgba(15,30,43,.85)] font-semibold uppercase leading-[.86] tracking-[-.05em]">{cur.title}</h2>
        </div>
        <p key={`r-${cur.slug}`} className="showcase-fade mt-5 max-w-[40em] text-[clamp(1rem,1.25vw,1.2rem)] leading-relaxed text-paper/[.9] [text-shadow:0_1px_12px_rgba(15,30,43,.95)]">{cur.role}</p>
        {cur.metric && <p key={`m-${cur.slug}`} className="showcase-fade mt-3 inline-block rounded-full bg-ink/80 px-4 py-1.5 text-[1rem] font-semibold text-returnair backdrop-blur-sm">{cur.metric}</p>}
        <Link href={`/projects/${cur.slug}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper">
          View project <Arrow />
        </Link>
      </div>

      {/* previous / next: labelled, with a chevron, and the next one nudges until the visitor moves once */}
      {([[-1, L, 'left-[2.5vw]'], [1, R, 'right-[2.5vw]']] as const).map(([d, it, pos]) => (
        <button key={d} type="button" onClick={() => go(d)} aria-label={`${d < 0 ? 'Previous' : 'Next'} project: ${it.title}`}
          className={`group absolute top-[56%] z-10 flex items-center gap-4 ${pos} ${d < 0 ? '' : 'flex-row-reverse text-right'} ${d > 0 && !touched ? 'showcase-nudge' : ''}`}>
          <span className="relative block h-20 w-20 overflow-hidden rounded-full ring-1 ring-paper/40 transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24">
            <Image src={it.image} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: it.focus ?? '50% 70%' }} />
            <span className="absolute inset-0 grid place-items-center bg-ink/45 text-paper transition-colors group-hover:bg-ink/25">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </span>
          <span className="hidden rounded-lg bg-ink/70 px-3 py-1.5 backdrop-blur-sm md:block">
            <span className="block text-[.8rem] text-paper/[.6]">{d < 0 ? 'Previous project' : 'Next project'}</span>
            <span className="block text-[.95rem] font-semibold uppercase tracking-[.1em] text-paper/[.88]">{it.title}</span>
          </span>
        </button>
      ))}

      {/* every project named at the bottom, so it is obvious there is more than one */}
      <div className="absolute inset-x-0 bottom-[calc(22px+env(safe-area-inset-bottom,0px))] z-10 flex flex-col items-center gap-3 px-4">
        <div role="tablist" aria-label="Choose a project" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-paper/20 bg-ink/70 p-1 backdrop-blur-sm">
          {items.map((it, k) => (
            <button key={it.slug} type="button" role="tab" aria-selected={k === i} onClick={() => jump(k)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-[.88rem] font-semibold transition-colors ${k === i ? 'bg-paper text-ink' : 'text-paper/[.72] hover:text-paper'}`}>{it.title}</button>
          ))}
        </div>
        <p className={`text-[.82rem] text-paper/[.55] transition-opacity duration-700 ${touched ? 'opacity-0' : 'opacity-100'}`}>
          <span className="hidden md:inline">Use the arrows at the sides or ← → on your keyboard</span><span className="md:hidden">Swipe or tap a project name</span>
        </p>
      </div>
    </section>
  )
}
