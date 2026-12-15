import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

// Shot changes are directed by project pair, never random: 1 to 2 right to left, 2 to 3 bottom to top, 3 to 4 left to right, 4 to 5 centre expansion.
type Variant = 'rtl' | 'btt' | 'ltr' | 'center'
const PAIR_VARIANT: Variant[] = ['rtl', 'btt', 'ltr', 'center']
const enterClip = (v: Variant, dir: number) =>
  v === 'center' ? 'inset(18% 18% 18% 18%)'
  : v === 'rtl' ? (dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)')
  : v === 'ltr' ? (dir > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)')
  : dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)'
const enterOffset = (v: Variant, dir: number) => (v === 'rtl' ? { xPercent: 3 * dir } : v === 'ltr' ? { xPercent: -3 * dir } : v === 'btt' ? { yPercent: 3 * dir } : {})
const exitOffset = (v: Variant, dir: number) => (v === 'rtl' ? { xPercent: -2 * dir } : v === 'ltr' ? { xPercent: 2 * dir } : v === 'btt' ? { yPercent: -2 * dir } : {})

/**
 * The actual GSAP/ScrollTrigger construction for the Selected Projects gallery, split into its own module
 * because its bytes are fetched only once the section is near the
 * viewport, not parsed as part of the initial homepage bundle. Pure function, no React — `setMounted` is
 * passed in so this module can still progressively mount project images without importing React itself or
 * reaching back into the component; everything else is identical to V7.4.1, just relocated.
 */
export function setupProjectsMotion(rootEl: HTMLElement, setMounted: (updater: (m: number) => number) => void): () => void {
  const q = gsap.utils.selector(rootEl)
  const mm = gsap.matchMedia()

  mm.add('(min-width: 1024px)', () => {
    const stage = q('[data-stage]')[0] as HTMLElement
    const layers = q('[data-layer]') as HTMLElement[]
    const imgs = q('[data-img]') as HTMLElement[]
    const caps = q('[data-pcap]') as HTMLElement[]
    const names = q('[data-pname]') as HTMLElement[]
    const pline = q('[data-pline]')[0] as HTMLElement
    const n = layers.length
    let current = 0
    let pendingTarget: number | null = null
    let pendingSince = 0
    const COMMIT_STABILITY_MS = 90
    const NAME_IDLE = 0.4
    let active: gsap.core.Timeline | null = null

    gsap.set(names, { opacity: NAME_IDLE }); gsap.set(names[0], { opacity: 1 })
    // hover lifts an inactive name to 70% (never above the active one)
    const hoverOff: (() => void)[] = []
    names.forEach((li, i) => {
      const on = () => { if (i !== current) gsap.to(li, { opacity: 0.7, duration: 0.25, ease: EASE.settle, overwrite: 'auto' }) }
      const off = () => { if (i !== current) gsap.to(li, { opacity: NAME_IDLE, duration: 0.25, ease: EASE.settle, overwrite: 'auto' }) }
      li.addEventListener('pointerenter', on); li.addEventListener('pointerleave', off)
      hoverOff.push(() => { li.removeEventListener('pointerenter', on); li.removeEventListener('pointerleave', off) })
    })
    gsap.set(pline, { scaleY: 0, transformOrigin: 'top' })
    layers.forEach((layer, i) => gsap.set(layer, i === 0 ? { visibility: 'visible', zIndex: 10 } : { visibility: 'hidden', zIndex: 1, clipPath: 'inset(0 0 0 100%)' }))
    caps.forEach((cap, i) => gsap.set(cap, { yPercent: i === 0 ? 0 : 110 }))

    const go = (to: number) => {
      if (to === current) return
      active?.progress(1)
      const from = current
      const dir = to > from ? 1 : -1
      const v = PAIR_VARIANT[Math.min(from, to) % PAIR_VARIANT.length]
      current = to
      setMounted((m) => Math.max(m, to + 2))
      gsap.set(layers[to], { visibility: 'visible', zIndex: 10, clipPath: enterClip(v, dir) })
      gsap.set(layers[from], { zIndex: 5 })
      // the new picture enters already oversized and settles; the caption follows once the picture has begun to move
      gsap.set(imgs[to], { scale: v === 'center' ? 1.045 : 1.04, xPercent: 0, yPercent: 0, ...enterOffset(v, dir) })
      gsap.set(caps[to], { yPercent: dir * 110 })
      active = gsap.timeline({
        onComplete: () => {
          gsap.set(layers[from], { visibility: 'hidden', opacity: 1, clipPath: 'inset(0 0 0 100%)' })
          gsap.set(imgs[from], { scale: 1, xPercent: 0, yPercent: 0 })
          active = null
        },
      })
      active
        .to(layers[to], { clipPath: 'inset(0 0% 0 0%)', duration: 0.65, ease: EASE.enter }, 0)
        .to(imgs[to], { scale: 1, xPercent: 0, yPercent: 0, duration: 0.7, ease: EASE.settle }, 0)
        .to(imgs[from], { scale: 0.965, ...exitOffset(v, dir), duration: 0.65, ease: EASE.scrub }, 0)
        .to(layers[from], { opacity: 0.55, duration: 0.6, ease: EASE.scrub }, 0)
        .to(caps[from], { yPercent: dir * -110, duration: 0.45, ease: EASE.scrub }, 0)
        .to(caps[to], { yPercent: 0, duration: 0.5, ease: EASE.enter }, 0.18)
        .to(names[from], { opacity: NAME_IDLE, duration: 0.4, ease: EASE.settle }, 0)
        .to(names[to], { opacity: 1, duration: 0.4, ease: EASE.settle }, 0.1)
    }

    ScrollTrigger.create({
      trigger: rootEl, start: 'top top', end: `+=${(n - 1) * 62}%`, pin: stage, anticipatePin: 1,
      // `snapTo` is a function, not a fixed interval, and that matters: GSAP's own snap-settle animation
      // runs independently of the hysteresis below and moves the actual scroll position, so if it snapped
      // to plain nearest-neighbor it could glide the scroll — and re-fire onUpdate along the way — right
      // past the current index and into the one behind it, undoing a commit the visitor already saw
      // settle. Snapping in the direction of travel (self.direction, GSAP's own record of the last real
      // scroll direction) means a project is only ever left going the way the visitor was already
      // scrolling: "if you stop scrolling, the site stops" — a backward settle can only happen after a
      // genuine upward scroll, never as a side effect of a forward scroll's own momentum settling.
      snap: {
        snapTo: (value: number, self?: ScrollTrigger) => {
          const pos = value * (n - 1)
          const dir = (self?.direction ?? 1) >= 0 ? 1 : -1
          const base = dir > 0 ? Math.floor(pos) : Math.ceil(pos)
          const frac = Math.abs(pos - base)
          const idx = frac > 0.5 ? base + dir : base
          return Math.max(0, Math.min(n - 1, idx)) / (n - 1)
        },
        duration: { min: 0.25, max: 0.6 }, delay: 0.05, ease: EASE.scrub,
      },
      // The active project must never flicker forward-then-back just because the visitor paused mid-
      // scroll, or because natural scroll deceleration lets `self.progress` settle on the far side of a
      // boundary only briefly before easing back. A single instantaneous "closer to index X" reading is
      // not enough evidence of intent: this debounces the THRESHOLD CROSSING itself — a candidate target
      // must stay the desired one for a short, continuous stability window before it's actually committed
      // via `go()`. If the position drifts back to the current cell before that window elapses, the
      // pending change is simply cancelled — no flicker, because `go()` (which does all the visible DOM
      // work) was never called for the abandoned candidate in the first place. Enter → active → hold: a
      // committed project holds until a genuinely sustained scroll signal earns the next one.
      onUpdate: (self) => {
        const pos = self.progress * (n - 1)
        gsap.set(pline, { scaleY: self.progress })
        // Same direction-aware rounding as `snapTo` above, so the two can never disagree about which
        // index a given scroll position belongs to.
        const dir = self.direction >= 0 ? 1 : -1
        const base = dir > 0 ? Math.floor(pos) : Math.ceil(pos)
        const frac = Math.abs(pos - base)
        const desired = Math.max(0, Math.min(n - 1, frac > 0.5 ? base + dir : base))
        const now = performance.now()
        if (desired !== current) {
          if (pendingTarget !== desired) { pendingTarget = desired; pendingSince = now }
          else if (now - pendingSince >= COMMIT_STABILITY_MS) { go(desired); pendingTarget = null }
        } else {
          pendingTarget = null
        }
        // subtle drift inside a hold: at most +-3%
        if (!active) gsap.set(imgs[current], { yPercent: (Math.round(pos) - pos) * 6 })
      },
    })
    return () => { active?.kill(); hoverOff.forEach((f) => f()) }
  })

  mm.add('(max-width: 1023px)', () => {
    q('[data-mcard]').forEach((card) => {
      gsap.fromTo(card, { clipPath: 'inset(0 0 14% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: EASE.settle, scrollTrigger: { trigger: card, start: 'top 85%', once: true } })
    })
  })

  return () => mm.revert()
}
