import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/data/site'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <Section className="pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="black">
      <Reveal>
        <div className="mb-14 max-w-4xl lg:mb-16">
          <div className="eyebrow">Legal</div>
          <h1 className="sec-heading">Privacy Policy</h1>
        </div>
      </Reveal>
      <div className="premium-surface max-w-3xl space-y-10 p-6 text-[0.92rem] leading-[1.9] text-white/[0.54] sm:p-8 lg:p-10">
        <Reveal>
          <p>Last updated: {new Date().getFullYear()}</p>
          <p className="mt-4">
            This website belongs to {SITE.name}. I respect your privacy. This policy explains what information this
            site collects and how it is used.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-3 font-syne text-xl font-bold tracking-[-0.03em] text-white">Information Collected</h2>
          <p>
            When you use the contact form, your name, email address, and message are collected solely to respond to
            your enquiry. This information is not stored in any database and is not shared with third parties.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-3 font-syne text-xl font-bold tracking-[-0.03em] text-white">Analytics</h2>
          <p>
            This site may use basic, privacy-respecting analytics to understand general usage patterns (e.g., which
            pages are visited). No personally identifiable information is collected through analytics.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="mb-3 font-syne text-xl font-bold tracking-[-0.03em] text-white">Third-Party Services</h2>
          <p>
            This site is hosted on Vercel. Please refer to Vercel&apos;s privacy policy for information about how they
            handle data passing through their infrastructure.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="mb-3 font-syne text-xl font-bold tracking-[-0.03em] text-white">Contact</h2>
          <p>
            For any privacy-related questions, contact me at{' '}
            <a href={`mailto:${SITE.email}`} className="text-gold underline decoration-gold/[0.40] underline-offset-4 hover:decoration-gold">
              {SITE.email}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
