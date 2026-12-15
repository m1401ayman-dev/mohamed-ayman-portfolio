'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { Brand } from '@/components/ui/Brand'

gsap.registerPlugin(useGSAP)

/**
 * Route transition: an ink sheet wipes away (left to right) over the newly rendered page.
 * The overlay is set before paint (useGSAP runs in a layout effect), so the new page never flashes.
 * Skipped on first load and for reduced motion.
 */
export function PageTransition() {
  const pathname = usePathname()
  const sheet = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useGSAP(() => {
    if (first.current) { first.current = false; return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = sheet.current
    if (!node) return
    gsap.set(node, { clipPath: 'inset(0 0 0 0)', visibility: 'visible' })
    const tween = gsap.to(node, {
      clipPath: 'inset(0 0 0 100%)',
      duration: 0.5,
      delay: 0.08,
      ease: 'power3.inOut',
      onComplete: () => { gsap.set(node, { visibility: 'hidden' }) },
    })
    return () => { tween.kill() }
  }, { dependencies: [pathname] })

  return (
    <div ref={sheet} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[900] grid place-items-center bg-ink">
      <Brand variant="mark" tone="paper" className="h-14" />
    </div>
  )
}
