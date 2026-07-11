import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  target?: string
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
  target,
}: ButtonProps) {
  const base =
    'group relative inline-flex min-h-[3.25rem] items-center justify-center overflow-hidden border px-8 py-3.5 font-syne text-[0.68rem] font-extrabold uppercase tracking-[0.18em] transition-all duration-500 sm:px-9'
  const styles =
    variant === 'primary'
      ? 'border-gold/[0.75] bg-gradient-to-r from-gold via-gold2 to-gold text-black shadow-[0_20px_70px_rgba(200,168,75,0.20)] hover:-translate-y-0.5 hover:shadow-[0_26px_90px_rgba(200,168,75,0.28)]'
      : 'border-white/[0.16] bg-white/[0.025] text-white/[0.72] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:-translate-y-0.5 hover:border-gold/[0.55] hover:bg-gold/[0.055] hover:text-gold2'

  const content = (
    <>
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] bg-white/[0.20] opacity-0 blur-md transition-all duration-700 group-hover:left-[115%] group-hover:opacity-100" />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  )
  const classes = cn(base, styles, className)

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  )
}
