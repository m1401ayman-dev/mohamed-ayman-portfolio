'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

type LenisLike = { scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void }

/**
 * Pinned and scrubbed scenes measure images and type: refresh their positions once the page has really loaded
 * (window load and fonts). On a route change, reset Lenis to the top and refresh, so a page never opens mid-scroll
 * because Lenis still holds the old target.
 */
export function ScrollRefresh() {
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    // One refresh once the page, its images and its fonts have settled (a debounce merges the load and font events).
    let cancelled = false
    let timer: number | undefined
    const refresh = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => { if (!cancelled) ScrollTrigger.refresh() })
      }, 250)
    }
    if (document.readyState === 'complete') refresh()
    else window.addEventListener('load', refresh, { once: true })
    document.fonts?.ready.then(refresh)
    return () => { cancelled = true; window.clearTimeout(timer); window.removeEventListener('load', refresh) }
  }, [])

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const lenis = (window as typeof window & { __atlasLenis?: LenisLike }).__atlasLenis
    lenis?.scrollTo(0, { immediate: true, force: true })
    const id = window.setTimeout(() => { import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh()) }, 60)
    return () => window.clearTimeout(id)
  }, [pathname])

  return null
}
