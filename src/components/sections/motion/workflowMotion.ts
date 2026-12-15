import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * The actual GSAP/ScrollTrigger construction for Workflow's progress line and word-dimming, split out for
 * the same reason as `projectsMotion.ts`. The static step text is always
 * server-rendered; only this motion is deferred. Returns a cleanup function since this runs after an async
 * import, outside of useGSAP's automatic context tracking.
 */
export function setupWorkflowMotion(rootEl: HTMLElement): () => void {
  const list = rootEl.querySelector<HTMLElement>('[data-steps]')
  const line = rootEl.querySelector<HTMLElement>('[data-workflow-line]')
  if (!list || !line) return () => {}
  const steps = gsap.utils.toArray<HTMLElement>('[data-step]', rootEl)
  // only the word dims (the small number keeps its contrast)
  const words = steps.map((step) => step.querySelector<HTMLElement>('[data-step-word]') as HTMLElement)
  gsap.set(words, { opacity: 0.4 })
  const lineTween = gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: true } })
  const triggers = steps.map((step, i) => {
    const last = i === steps.length - 1
    return ScrollTrigger.create({
      trigger: step,
      start: 'top 62%',
      end: last ? 'bottom top' : 'bottom 62%',
      onToggle: (self) => { gsap.to(words[i], { opacity: self.isActive ? 1 : 0.4, duration: 0.5, ease: EASE.settle, overwrite: true }) },
    })
  })
  return () => {
    lineTween.scrollTrigger?.kill()
    lineTween.kill()
    triggers.forEach((t) => t.kill())
  }
}
