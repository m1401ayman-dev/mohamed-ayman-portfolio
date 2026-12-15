'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'

export interface LightboxItem {
  src: string
  caption?: string
}

interface LightboxProps {
  src: string | null
  caption?: string
  onClose: () => void
  items?: LightboxItem[]
}

export function Lightbox(props: LightboxProps) {
  // Remount the viewer session when the requested source changes. This keeps
  // zoom/index state in sync without synchronously calling setState in an effect.
  return <LightboxSession key={props.src ?? 'closed'} {...props} />
}

function LightboxSession({ src, caption, onClose, items }: LightboxProps) {
  const initialIndex = src && items?.length
    ? Math.max(0, items.findIndex((item) => item.src === src))
    : 0
  const [zoom, setZoom] = useState(1)
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  const active = useMemo(() => {
    if (items?.length) return items[Math.min(activeIndex, items.length - 1)]
    return src ? { src, caption } : null
  }, [activeIndex, caption, items, src])

  const move = useCallback((direction: -1 | 1) => {
    if (!items?.length) return
    setActiveIndex((index) => (index + direction + items.length) % items.length)
    setZoom(1)
  }, [items])

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === '+') setZoom((value) => Math.min(2.5, value + .25))
      if (event.key === '-') setZoom((value) => Math.max(1, value - .25))
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', key)
    if (src) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [src, onClose, move])

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {src && active && (
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[9999] flex flex-col bg-ink/[.99] p-3 sm:p-5" role="dialog" aria-modal="true" aria-label={active.caption || 'Project image viewer'}>
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-paper/[.15] pb-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="max-w-[58vw] truncate text-[.82rem] text-paper/[.60]">{active.caption}</div>
                {items && items.length > 1 && <div className="font-mono text-[.75rem] text-paper/[.58]">{activeIndex + 1}/{items.length}</div>}
              </div>
              <div className="flex items-center gap-2">
                {items && items.length > 1 && <button type="button" onClick={() => move(-1)} aria-label="Previous capture" className="grid h-11 w-11 place-items-center border border-paper/[.15] text-paper"><ChevronLeft size={17}/></button>}
                {items && items.length > 1 && <button type="button" onClick={() => move(1)} aria-label="Next capture" className="grid h-11 w-11 place-items-center border border-paper/[.15] text-paper"><ChevronRight size={17}/></button>}
                <button type="button" onClick={() => setZoom((value) => Math.max(1, value - .25))} aria-label="Zoom out" className="grid h-11 w-11 place-items-center border border-paper/[.15] text-paper"><Minus size={17}/></button>
                <span className="min-w-14 text-center font-mono text-[.75rem] text-paper/[.55]">{Math.round(zoom * 100)}%</span>
                <button type="button" onClick={() => setZoom((value) => Math.min(2.5, value + .25))} aria-label="Zoom in" className="grid h-11 w-11 place-items-center border border-paper/[.15] text-paper"><Plus size={17}/></button>
                <button type="button" onClick={onClose} aria-label="Close image viewer" className="grid h-11 w-11 place-items-center border border-paper/[.15] text-paper"><X size={19}/></button>
              </div>
            </div>
            <div className="relative flex-1 overflow-auto border border-paper/[.10] bg-[#0b1721]" onClick={onClose}>
              <div className="relative h-full min-h-[70vh] w-full origin-center transition-transform duration-200" style={{ transform: `scale(${zoom})` }} onClick={(event) => event.stopPropagation()}>
                <Image src={active.src} alt={active.caption || 'Gallery image'} fill sizes="96vw" className="object-contain p-2" />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  )
}
