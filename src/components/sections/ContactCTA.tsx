import Link from 'next/link'
import { SITE } from '@/data/site'

const CREDITS: [string, string][] = [
  ['WhatsApp', SITE.whatsapp],
  ['LinkedIn', SITE.social.linkedin],
  ['Behance', SITE.social.behance],
  ['Facebook', SITE.social.facebook],
  ['Instagram', SITE.social.instagram],
  ['CV', SITE.cv.onePage],
]

/** Contact as end credits: one line, one address, one row of links. No boxes. */
export function ContactCTA() {
  return (
    <section id="contact-cta" className="model-space relative px-5 pb-12 pt-44 sm:px-8 lg:px-12 lg:pb-16 lg:pt-72">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-[clamp(3rem,9vw,9.6rem)] font-semibold uppercase leading-[.9] tracking-[-.055em]">Start a project.</h2>
        <a href={`mailto:${SITE.email}`} data-cursor-label="Email" className="group relative mt-12 inline-block max-w-full break-words text-[clamp(1.5rem,4.6vw,5rem)] font-medium leading-[1.08] tracking-[-.04em] lg:mt-16">
          {SITE.email}
          <span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-[3px] origin-left scale-x-100 bg-resolved transition-transform duration-500 ease-out group-hover:scale-x-[.86]" />
        </a>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[.95rem] text-paper/[.6]">
          {CREDITS.map(([label, href]) => (
            <li key={label}><a href={href} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">{label}</a></li>
          ))}
          <li><Link href="/contact" className="transition-colors hover:text-paper">Contact form</Link></li>
        </ul>
      </div>
    </section>
  )
}
