'use client'

import { useEffect } from 'react'
import { useNearViewport } from '@/lib/useNearViewport'

/**
 * The site ends on one strong move: the name rises out of a mask, once.
 * Setup is deferred (useNearViewport) until the footer is close to the viewport, and the actual GSAP
 * construction lives in motion/footerMotion.ts, fetched only then rather than being part of the initial
 * bundle. Before that, the lines are hidden by the same `[data-hide]` + `.motion-ok`/`.motion-fallback`
 * convention used elsewhere on the site (plain `visibility`, set by CSS) rather than a transform, because
 * GSAP's `yPercent` preserves any transform it finds already on the element and layers its own on top of it
 * instead of replacing it — a CSS `transform: translateY(...)` pre-hide would permanently bake itself in as
 * an extra offset once GSAP starts animating `yPercent`, so the reveal would never visually reach 0.
 * `visibility` has no such interaction and is restored with a plain gsap.set the moment the real reveal is
 * set up (inside footerMotion.ts).
 */
export function FooterName() {
  const [root, near] = useNearViewport<HTMLDivElement>()
  useEffect(() => {
    if (!near) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    let cleanup = () => {}
    import('./motion/footerMotion')
      .then(({ setupFooterMotion }) => {
        if (cancelled || !root.current) return
        cleanup = setupFooterMotion(root.current)
      })
      .catch((err) => console.error('[footer] motion module failed to load', err))
    return () => { cancelled = true; cleanup() }
  }, [near, root])

  return (
    // No aria-label here: a plain <div> has an implicit role that does not support naming (axe:
    // aria-prohibited-attr), and it would only duplicate the visible "Mohamed Ayman" text below anyway.
    <div ref={root} className="select-none py-10">
      <div className="font-sans text-[clamp(3.6rem,18.6vw,24rem)] font-semibold uppercase leading-[.8] tracking-[-.065em]">
        <span className="block overflow-hidden pb-[.06em]"><span data-fname data-hide className="block">Mohamed</span></span>
        <span className="block overflow-hidden pb-[.06em] pl-[8vw]"><span data-fname data-hide className="block">Ayman</span></span>
      </div>
    </div>
  )
}
