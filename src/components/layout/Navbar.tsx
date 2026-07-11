'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { NAV_LINKS, SITE } from '@/data/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <motion.nav
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed left-0 right-0 top-0 z-[500] flex h-[78px] items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:h-[84px] lg:px-16',
        scrolled
          ? 'border-b border-white/[0.085] bg-black/[0.84] shadow-[0_18px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl'
          : 'border-b border-white/[0.045] bg-black/[0.16] backdrop-blur-[3px]'
      )}
    >
      <Link
        href="/"
        className="group flex items-center gap-3.5 font-syne text-[0.76rem] font-extrabold uppercase tracking-[0.21em] text-white transition-colors duration-300 hover:text-gold2"
        aria-label={`${SITE.name} home`}
      >
        <span className="relative h-px w-8 bg-gold transition-all duration-500 group-hover:w-12">
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border border-gold bg-black" />
        </span>
        <span>{SITE.name}</span>
      </Link>

      <ul className="hidden list-none items-center gap-9 lg:flex">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative py-3 text-[0.65rem] font-extrabold uppercase tracking-[0.19em] transition-colors duration-300 after:absolute after:bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300',
                  active
                    ? 'text-gold2 after:scale-x-100'
                    : 'text-white/[0.42] after:scale-x-0 hover:text-white/[0.84] hover:after:scale-x-100'
                )}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="hidden items-center gap-3 lg:flex">
        <Link
          href={SITE.social.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex h-10 w-10 items-center justify-center border border-white/[0.10] bg-white/[0.025] font-syne text-[0.62rem] font-extrabold uppercase tracking-[0.08em] text-white/[0.48] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.55] hover:text-gold"
          aria-label="Open Mohamed Ayman LinkedIn profile"
        >
          in
        </Link>
        <Link
          href={SITE.cv.onePage}
          target="_blank"
          rel="noreferrer"
          className="group relative inline-flex items-center gap-2 overflow-hidden border border-gold/[0.48] bg-gold/[0.045] px-5 py-2.5 font-syne text-[0.66rem] font-extrabold uppercase tracking-[0.17em] text-gold transition-all duration-500 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-black"
        >
          <Download size={14} strokeWidth={2} />
          <span className="relative z-10">Download CV</span>
        </Link>
      </div>

      <button
        className="flex h-11 w-11 items-center justify-center border border-white/[0.11] bg-white/[0.035] text-white transition-colors duration-300 hover:border-gold/[0.50] hover:text-gold lg:hidden"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={21} strokeWidth={1.8} /> : <Menu size={21} strokeWidth={1.8} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[78px] border-b border-white/[0.09] bg-black/[0.965] p-5 shadow-[0_28px_80px_rgba(0,0,0,0.50)] backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block border px-4 py-4 text-sm font-extrabold uppercase tracking-[0.15em] transition-all duration-300',
                        active
                          ? 'border-gold/[0.38] bg-gold/[0.085] text-gold2'
                          : 'border-transparent text-white/[0.62] hover:border-white/[0.11] hover:bg-white/[0.035] hover:text-gold'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
              <li className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                <Link
                  href={SITE.cv.onePage}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full border border-gold/[0.66] bg-gold px-5 py-4 text-center font-syne text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-black transition-colors hover:bg-gold2"
                >
                  Download CV
                </Link>
                <Link
                  href="/contact"
                  className="block w-full border border-white/[0.12] bg-white/[0.035] px-5 py-4 text-center font-syne text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-white/[0.72] transition-colors hover:border-gold/[0.55] hover:text-gold"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
