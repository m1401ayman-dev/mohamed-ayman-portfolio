import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ContactForm } from '@/components/sections/ContactForm'
import { Download, ExternalLink } from 'lucide-react'
import { SITE } from '@/data/site'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Reach out to discuss your HVAC design or BIM coordination project. Based in Cairo, Egypt — available for projects across Egypt, the GCC, and remotely worldwide.',
  path: '/contact',
})

const CONTACT_ITEMS = [
  {
    icon: '📧',
    label: 'Email — Click to send',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: '💬',
    label: 'WhatsApp — Click to chat',
    value: '+20 115 237 2983',
    href: SITE.whatsapp,
  },
  {
    icon: '💼',
    label: 'LinkedIn — Professional profile',
    value: 'Mohamed Ayman on LinkedIn',
    href: SITE.social.linkedin,
  },
  {
    icon: '🎨',
    label: 'Behance — Portfolio profile',
    value: 'Behance portfolio',
    href: SITE.social.behance,
  },
  {
    icon: '📍',
    label: 'Location',
    value: `${SITE.location} — Remote Worldwide`,
    href: 'https://maps.google.com/?q=Cairo,Egypt',
  },
]

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: SITE.social.linkedin },
  { label: 'Behance', href: SITE.social.behance },
  { label: 'Facebook', href: SITE.social.facebook },
  { label: 'Instagram', href: SITE.social.instagram },
]

export default function ContactPage() {
  return (
    <Section className="blueprint-depth pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="ink">
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-28">
        <Reveal direction="left">
          <div className="eyebrow">Contact</div>
          <h1 className="sec-heading mb-8">
            Let&apos;s build something <em>remarkable</em>
          </h1>
          <p className="body-copy mb-12 max-w-[660px]">
            Available for freelance HVAC design and BIM coordination projects — hospitals, commercial buildings,
            universities, hotels. Based in {SITE.location}, working with clients across Egypt, the GCC, and remotely
            worldwide.
          </p>
          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={SITE.cv.onePage}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[3.5rem] items-center justify-center gap-2 border border-gold/[0.66] bg-gold px-5 py-4 font-syne text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold2"
            >
              <Download size={16} strokeWidth={2} />
              Download One-Page CV
            </a>
            <a
              href={SITE.cv.full}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[3.5rem] items-center justify-center gap-2 border border-white/[0.14] bg-white/[0.035] px-5 py-4 font-syne text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-white/[0.72] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/[0.55] hover:text-gold"
            >
              Full CV
              <ExternalLink size={14} strokeWidth={2} />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            {CONTACT_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="premium-card group flex items-center gap-5 bg-black/[0.46] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold/[0.32]"
              >
                <div className="flex h-12 w-12 flex-none items-center justify-center border border-white/[0.1] bg-white/[0.03] text-lg transition-all duration-300 group-hover:border-gold/[0.50] group-hover:bg-gold/[0.08]">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="mb-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-white/[0.32]">
                    {item.label}
                  </div>
                  <div className="break-words text-[0.9rem] font-semibold leading-relaxed text-white/[0.78]">{item.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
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
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
