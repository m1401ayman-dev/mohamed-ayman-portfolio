import { cn } from '@/lib/utils'
import { Container } from './Container'

interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
  bg?: 'black' | 'ink' | 'ink2' | 'paper'
  containerClassName?: string
}

const bgMap = {
  black: 'bg-ink text-paper',
  ink: 'bg-ink text-paper',
  ink2: 'bg-ink2 text-paper',
  paper: 'bg-paper text-ink',
}

export function Section({ children, id, className, bg = 'ink', containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('relative overflow-hidden py-24 sm:py-28 lg:py-32', bgMap[bg], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
