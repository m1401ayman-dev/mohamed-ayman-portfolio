'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref to attach to a section root and a boolean that flips to true, once, the first time the
 * section comes within `rootMargin` of the viewport. Used to defer GSAP/ScrollTrigger setup for
 * below-the-fold homepage sections (Al-Demerdash, Selected Projects, Workflow, the closing name) so that
 * initial hydration does not pay for creating timelines, tweens and ScrollTriggers the visitor has not
 * scrolled near yet. The opening scene (Hero/Capital Med) is exempt by design and initializes immediately.
 *
 * The observer disconnects after the first hit — sections do not need to re-defer once activated. If
 * IntersectionObserver is unavailable, `near` starts true (decided once, in the initializer) so nothing
 * is silently skipped.
 */
export function useNearViewport<T extends Element>(rootMargin = '150% 0px 150% 0px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (near) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setNear(true)
        io.disconnect()
      }
    }, { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [near, rootMargin])

  return [ref, near] as const
}
