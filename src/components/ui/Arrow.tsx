/** One custom arrow (thin stroke, 1.4). Used only where a link leaves the flow (case studies). Everything else is text. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={`inline-block h-[.85em] w-[.85em] ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 13L13 3M5.5 3H13v7.5" />
    </svg>
  )
}
