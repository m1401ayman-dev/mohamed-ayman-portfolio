import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * The actual GSAP/ScrollTrigger construction for the closing name reveal, split out for the same reason as
 * the other motion modules. `visibility` is restored explicitly (see the note in FooterName.tsx: GSAP's
 * `yPercent` preserves any pre-existing transform rather than replacing it, so the pre-hide state must be
 * `visibility`-based, not a CSS transform).
 */
export function setupFooterMotion(rootEl: HTMLElement): () => void {
  const lines = gsap.utils.toArray<HTMLElement>('[data-fname]', rootEl)
  gsap.set(lines, { visibility: 'inherit', yPercent: 104 })
  const tween = gsap.to(lines, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: EASE.enter, scrollTrigger: { trigger: rootEl, start: 'top 84%', once: true } })
  return () => { tween.scrollTrigger?.kill(); tween.kill() }
}
