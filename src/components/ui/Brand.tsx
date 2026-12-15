import { cn } from '@/lib/utils'

type BrandProps = {
  variant?: 'mark' | 'horizontal' | 'stacked'
  tone?: 'ink' | 'paper'
  secondary?: string
  className?: string
  wordmarkClassName?: string
}

/**
 * MA mark (V7): a ligature, not a symbol. The M's right stem is also the A's left foot, so the two letters
 * are one shape (letterform, proportion and shared stroke; no engineering metaphor). Two filled paths, one colour.
 * Keep this component's API stable: nav, footer, About, page transition, favicon and OG all use it.
 */
export const MARK_VIEWBOX = '0 8 60 48'
export const MARK_PATH_M = 'M4 54V10H11.5L19 26L26.5 10H34V54H27V26.5L21 38H17L11 26.5V54Z'
export const MARK_PATH_A = 'M28 54L38 10H44L54 54H47L45.2 45H36.8L35 54Z M38.6 38H44.4L41.5 23.5Z'

export function MarkShape({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden="true" className={className} focusable="false">
      <path d={MARK_PATH_M} fill="currentColor" />
      <path d={MARK_PATH_A} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

export function Brand({ variant = 'horizontal', tone = 'paper', secondary, className, wordmarkClassName }: BrandProps) {
  const color = tone === 'paper' ? 'text-paper' : 'text-ink'
  const Mark = <MarkShape className="brand-mark h-full w-full" />

  if (variant === 'mark') {
    return <span className={cn('brand inline-block aspect-[60/48]', color, className)}>{Mark}</span>
  }
  if (variant === 'stacked') {
    return (
      <div className={cn('brand flex flex-col items-start', color, className)}>
        <span className="block aspect-[60/48] h-16 sm:h-20">{Mark}</span>
        <span className={cn('mt-5 text-[clamp(2.2rem,5vw,5.4rem)] font-semibold uppercase leading-[.9] tracking-[-.045em]', wordmarkClassName)}>Mohamed Ayman</span>
        {secondary && <span className="mt-3 font-mono text-xs opacity-60">{secondary}</span>}
      </div>
    )
  }
  return (
    <span className={cn('brand inline-flex items-center gap-3', color, className)}>
      <span className="block aspect-[60/48] h-8 shrink-0">{Mark}</span>
      <span className="min-w-0 leading-none">
        <span className={cn('block whitespace-nowrap text-[.98rem] font-semibold tracking-[-.02em]', wordmarkClassName)}>Mohamed Ayman</span>
        {secondary && <span className="mt-1 block whitespace-nowrap font-mono text-[.75rem] opacity-60">{secondary}</span>}
      </span>
    </span>
  )
}
