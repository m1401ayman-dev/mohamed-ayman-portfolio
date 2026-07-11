'use client'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'left' | 'right'
  delay?: number
}

const dirClass = {
  up: 'reveal',
  left: 'reveal-left',
  right: 'reveal-right',
}

export function Reveal({ children, className, direction = 'up', delay = 0 }: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cn(dirClass[direction], className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}
