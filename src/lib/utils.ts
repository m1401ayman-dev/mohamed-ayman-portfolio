import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function smoothScroll(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const navH = 76
  const top = el.getBoundingClientRect().top + window.pageYOffset - navH
  window.scrollTo({ top, behavior: 'smooth' })
}

/** "Location, Country" without repeating the country when the location already is it. */
export function placeLabel(meta: { location: string; country: string }): string {
  return meta.location === meta.country || meta.location.endsWith(meta.country) ? meta.location : `${meta.location}, ${meta.country}`
}
