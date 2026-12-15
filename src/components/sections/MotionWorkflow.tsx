'use client'

import { useEffect } from 'react'
import { useNearViewport } from '@/lib/useNearViewport'

const STEPS = ['Model', 'Coordinate', 'Resolve', 'Document', 'Deliver']

/** A real sequence, so it is numbered. One line moves down; exactly one word is lit at a time. No pin. */
export function MotionWorkflow() {
  const [root, near] = useNearViewport<HTMLElement>()
  // The actual GSAP construction lives in motion/workflowMotion.ts and is fetched only once this section
  // is near the viewport, instead of being part of the initial bundle.
  useEffect(() => {
    if (!near) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    let cleanup = () => {}
    import('./motion/workflowMotion')
      .then(({ setupWorkflowMotion }) => {
        if (cancelled || !root.current) return
        cleanup = setupWorkflowMotion(root.current)
      })
      .catch((err) => console.error('[workflow] motion module failed to load', err))
    return () => { cancelled = true; cleanup() }
  }, [near, root])

  return (
    <section ref={root} id="workflow" className="model-space px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <h2 className="sr-only">Workflow</h2>
      <div data-steps className="relative mx-auto max-w-[1600px] pl-8 sm:pl-14">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-paper/[.18]"><div data-workflow-line className="h-full w-px origin-top bg-resolved" /></div>
        {STEPS.map((step, i) => (
          <div key={step} data-step className="flex items-baseline gap-5 py-1.5 sm:gap-8 lg:py-3">
            <span className="w-8 shrink-0 font-mono text-[.85rem] text-paper/[.66] sm:w-12">{String(i + 1).padStart(2, '0')}</span>
            <span data-step-word className="text-[clamp(2.9rem,10.6vw,12.75rem)] font-semibold uppercase leading-[.86] tracking-[-.065em]">{step}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
