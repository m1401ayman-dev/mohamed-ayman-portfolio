import { cn } from '@/lib/utils'
import { Container } from './Container'

interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
  bg?: 'black' | 'ink' | 'ink2'
  containerClassName?: string
}

const bgMap = {
  black: 'bg-black/[0.84]',
  ink: 'bg-ink/[0.92]',
  ink2: 'bg-ink2/[0.92]',
}

export function Section({ children, id, className, bg = 'black', containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('relative overflow-hidden py-28 sm:py-32 lg:py-40', bgMap[bg], className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.10] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.018] to-transparent" />
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
