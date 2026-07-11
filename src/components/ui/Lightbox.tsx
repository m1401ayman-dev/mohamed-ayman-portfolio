'use client'
import Image from 'next/image'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface LightboxProps {
  src: string | null
  caption?: string
  onClose: () => void
}

export function Lightbox({ src, caption, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    if (src) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [src, onClose])

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex cursor-zoom-out flex-col items-center justify-center gap-5 bg-black/[0.986] p-4 backdrop-blur-md sm:p-6 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-0 technical-grid opacity-[0.10]" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-white/[0.11] bg-white/[0.035] text-white/[0.54] transition-all duration-300 hover:border-gold/[0.50] hover:text-gold lg:right-7 lg:top-7"
          >
            <X size={22} strokeWidth={1.7} />
          </button>
          <motion.div
            initial={{ scale: 0.965, opacity: 0, filter: 'blur(8px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            exit={{ scale: 0.965, opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="art-frame relative h-[78vh] w-[92vw] cursor-default overflow-hidden bg-ink2/[0.44] shadow-[0_38px_120px_rgba(0,0,0,0.68)]"
          >
            <Image src={src} alt={caption || 'Gallery image'} fill sizes="92vw" className="object-contain p-3" />
          </motion.div>
          {caption && (
            <p className="relative z-10 max-w-2xl px-4 text-center text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-white/[0.46]">
              {caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
