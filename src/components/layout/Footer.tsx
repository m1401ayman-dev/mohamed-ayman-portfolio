import Link from 'next/link'
import { Download, ExternalLink } from 'lucide-react'
import { FOOTER_LINKS, SITE } from '@/data/site'

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: SITE.social.linkedin },
  { label: 'Behance', href: SITE.social.behance },
  { label: 'Facebook', href: SITE.social.facebook },
  { label: 'Instagram', href: SITE.social.instagram },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-black px-5 py-16 sm:px-8 lg:px-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 technical-grid opacity-[0.10]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/[0.36] to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70vw] -translate-x-1/2 bg-[radial-gradient(circle,rgba(200,168,75,0.10),transparent_62%)]" />

      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-14 max-w-4xl">
          <div className="eyebrow">Closing frame</div>
          <div className="font-syne text-[clamp(2.8rem,7vw,7rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.08em] text-white/[0.10]">
            Engineering
            <br />
            clarity
          </div>
        </div>

        <div className="editorial-rule mb-10" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:gap-16">
          <div>
            <Link
              href="/"
              className="font-syne text-sm font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:text-gold"
            >
              {SITE.name.split(' ')[0]} <span className="text-gold">{SITE.name.split(' ')[1]}</span>{' '}
              {SITE.name.split(' ')[2]}
            </Link>
            <div className="mt-3 max-w-xs text-[0.66rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-white/[0.30]">
              HVAC BIM Engineer · {SITE.location} · Available Worldwide
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.cv.onePage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-gold/[0.50] bg-gold/[0.06] px-4 py-3 font-syne text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-black"
              >
                <Download size={14} strokeWidth={2} />
                One-Page CV
              </a>
              <a
                href={SITE.cv.full}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/[0.12] bg-white/[0.025] px-4 py-3 font-syne text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-white/[0.54] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.55] hover:text-gold"
              >
                Full CV
              </a>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-7 gap-y-3" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-white/[0.34] transition-colors duration-300 hover:text-gold2"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="lg:text-right">
            <div className="mb-4 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white/[0.28]">
              Connect
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/[0.10] bg-white/[0.025] px-3.5 py-2.5 text-[0.61rem] font-bold uppercase tracking-[0.12em] text-white/[0.42] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.55] hover:text-gold"
                >
                  {link.label}
                  <ExternalLink size={12} strokeWidth={2} />
                </a>
              ))}
            </div>
            <div className="mt-8 text-[0.64rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-white/[0.24]">
              © {new Date().getFullYear()} {SITE.name}
              <br />
              Precision before construction
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
