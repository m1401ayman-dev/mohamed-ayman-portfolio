'use client'

import { useEffect, useRef, useState } from 'react'

export function ContextCursor() {
  const cursor = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    const fine = window.matchMedia('(pointer:fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    const onMove = (event: PointerEvent) => {
      const node = cursor.current
      if (!node) return
      node.style.transform = `translate3d(${event.clientX + 16}px,${event.clientY + 16}px,0)`
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor-label]') : null
      setLabel(target?.dataset.cursorLabel ?? '')
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div ref={cursor} aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-[999] hidden translate-x-0 translate-y-0 rounded-sm border border-paper/[.18] bg-ink/[.92] px-2.5 py-1.5 font-mono text-[.75rem] text-paper transition-opacity duration-150 md:block ${label ? 'opacity-100' : 'opacity-0'}`}>
      {label}
    </div>
  )
}
