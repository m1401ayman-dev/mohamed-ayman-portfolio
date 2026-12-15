'use client'

import { useEffect } from 'react'

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    let cancelled = false
    let destroy = () => {}
    ;(async () => {
      const [{ default: Lenis }, gsapModule, triggerModule] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return
      const gsap = gsapModule.gsap
      const ScrollTrigger = triggerModule.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)
      const lenis = new Lenis({ duration: 1.02, smoothWheel: true, touchMultiplier: 1 })
      ;(window as typeof window & { __atlasLenis?: typeof lenis }).__atlasLenis = lenis
      const update = () => ScrollTrigger.update()
      const tick = (time: number) => lenis.raf(time * 1000)
      lenis.on('scroll', update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      destroy = () => {
        lenis.off('scroll', update)
        gsap.ticker.remove(tick)
        lenis.destroy()
        delete (window as typeof window & { __atlasLenis?: typeof lenis }).__atlasLenis
      }
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })()
    return () => {
      cancelled = true
      destroy()
    }
  }, [])
  return null
}
