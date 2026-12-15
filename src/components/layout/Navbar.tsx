'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import {Menu, X} from 'lucide-react'
import { NAV_LINKS, SITE } from '@/data/site'
import { cn } from '@/lib/utils'
import { Brand } from '@/components/ui/Brand'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.min(520, window.innerHeight * .56))
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const showWordmark = pathname !== '/' || scrolled

  return (
    <LazyMotion features={domAnimation}>
      <m.nav initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .5, ease: [.16,1,.3,1] }} className="pointer-events-none fixed inset-x-0 top-0 z-[500] flex justify-center px-3 pt-3 sm:pt-4">
        <div className={cn('pointer-events-auto flex h-[60px] w-full max-w-[1180px] items-center justify-between rounded-full border px-2.5 pl-3 transition-colors duration-300 sm:pl-4', scrolled || pathname !== '/' ? 'border-paper/[.15] bg-ink/[.92] backdrop-blur-xl' : 'border-paper/[.10] bg-ink/[.50] backdrop-blur-md')}>
          <Link href="/" onClick={() => setMenuOpen(false)} className="group flex min-w-0 items-center" aria-label={`${SITE.name} home`}>
            <Brand key={pathname} variant="mark" className="brand-route brand-intro h-9 shrink-0 transition-transform duration-300 group-hover:scale-[1.04]" />
            <span className={cn('ml-2 hidden overflow-hidden transition-all duration-500 md:block', showWordmark ? 'max-w-[220px] opacity-100' : 'max-w-0 opacity-0')}>
              <Brand variant="horizontal" className="brand-wordmark-only" wordmarkClassName="text-[.96rem]" />
            </span>
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return <li key={link.href}><Link href={link.href} aria-current={active ? 'page' : undefined} className={cn('rounded-full px-3.5 py-2 text-[.9rem] font-semibold transition-colors', active ? 'bg-paper/[.10] text-paper' : 'text-paper/[.60] hover:text-paper')}>{link.label}</Link></li>
            })}
          </ul>
          <div className="hidden items-center gap-2 lg:flex">
            <Link href={SITE.cv.onePage} target="_blank" rel="noreferrer" data-cursor-label="CV" className="inline-flex min-h-10 items-center rounded-full bg-paper px-5 text-[.86rem] font-semibold text-ink">Download CV</Link>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-paper/[.15] text-paper lg:hidden" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <m.div initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .38, ease: [.16,1,.3,1] }} className="pointer-events-auto fixed inset-0 z-[-1] bg-ink px-6 pt-24 lg:hidden">
              <div className="mx-auto max-w-xl border-t border-paper/[.15]">
                <Brand variant="horizontal" className="my-6" secondary="HVAC · MEP BIM" />
                {NAV_LINKS.map((link, i) => <m.div key={link.href} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.05+i*.045,duration:.35}}><Link href={link.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-paper/[.15] py-5 text-[clamp(1.7rem,8vw,3.2rem)] font-semibold tracking-[-.045em] text-paper"><span>{link.label}</span><span className="font-mono text-xs text-resolved">{String(i+1).padStart(2,'0')}</span></Link></m.div>)}
                <div className="mt-7 grid gap-3 sm:grid-cols-2"><Link href={SITE.cv.onePage} target="_blank" className="paper-button">Download CV</Link><Link href="/contact" onClick={() => setMenuOpen(false)} className="ink-button">Start a project</Link></div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.nav>
    </LazyMotion>
  )
}
