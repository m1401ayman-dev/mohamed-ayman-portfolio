'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function ProjectHeroImage({ src, alt }: { src: string; alt: string }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const image = root.current?.querySelector('[data-image]')
    if (!image || !root.current) return
    gsap.set(root.current, { clipPath: 'inset(0 100% 0 0)' })
    gsap.set(image, { scale: 1.08 })
    const reveal = gsap.to(root.current, { clipPath: 'inset(0 0% 0 0)', duration: .85, ease: 'power3.out', delay: .08, clearProps: 'clipPath' })
    const scale = gsap.to(image, { scale: 1, duration: 1.05, ease: 'power3.out', delay: .08 })
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const parallax = gsap.to(image, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: .8 } })
      return () => parallax.kill()
    })
    return () => { reveal.kill(); scale.kill(); mm.revert() }
  }, { scope: root })
  return <div ref={root} className="absolute inset-0 overflow-hidden"><Image src={src} alt={alt} fill priority sizes="100vw" data-image className="object-cover will-change-transform"/></div>
}
