import Link from 'next/link'
import { FOOTER_LINKS, SITE } from '@/data/site'
import { MarkShape } from '@/components/ui/Brand'
import { FooterName } from '@/components/layout/FooterName'

/** The site ends the way it starts: the name, across the whole frame. */
export function Footer() {
  return (
    <footer className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden bg-ink px-5 pb-7 pt-6 text-paper sm:px-8 lg:px-12">
      <div className="flex items-center justify-between">
        <MarkShape className="h-11 w-auto text-paper" />
        <nav className="flex flex-wrap justify-end gap-x-6 gap-y-2 text-[.9rem] text-paper/[.72]" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => <Link key={link.href} href={link.href} className="hover:text-paper">{link.label}</Link>)}
          <a href={SITE.business.url} target="_blank" rel="noreferrer" className="hover:text-paper">{SITE.business.name}</a>
        </nav>
      </div>
      <FooterName />
      <div className="flex flex-wrap items-end justify-between gap-4 text-[.85rem] text-paper/[.66]">
        <span>Drawn and coordinated by Mohamed Ayman Esmail · Cairo · Working across Egypt, the Gulf and the USA</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
