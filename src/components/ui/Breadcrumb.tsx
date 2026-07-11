import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Crumb {
  label: string
  href?: string
}

export function Breadcrumb({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('flex items-center gap-2 text-[0.68rem] tracking-[0.1em] uppercase text-white/30 mb-8', className)}
    >
      <ol className="flex items-center gap-2 list-none flex-wrap">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <li key={crumb.label} className="flex items-center gap-2">
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold outline-none"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  className={isLast ? 'text-gold' : ''}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {crumb.label}
                </span>
              )}
              {!isLast && (
                <span aria-hidden="true" className="text-white/20">
                  /
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
