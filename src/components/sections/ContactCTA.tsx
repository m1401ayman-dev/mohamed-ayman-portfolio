import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { SITE } from '@/data/site'

export function ContactCTA() {
  return (
    <Section id="contact-cta" bg="ink" className="blueprint-depth">
      <Reveal className="premium-surface mx-auto max-w-4xl px-6 py-14 text-center sm:px-10 lg:px-16 lg:py-20">
        <div className="eyebrow justify-center">Contact</div>
        <h2 className="sec-heading mb-8">
          Let&apos;s build something <em>remarkable</em>
        </h2>
        <p className="body-copy mx-auto mb-11 max-w-2xl">
          Available for freelance HVAC design and BIM coordination projects — hospitals, commercial buildings,
          universities, hotels. Based in {SITE.location}, working with clients across Egypt, the GCC, and remotely
          worldwide.
        </p>
        <div className="editorial-rule mx-auto mb-10 max-w-lg" />
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button href="/contact" variant="primary">
            Discuss a Project
          </Button>
          <Button href={SITE.cv.onePage} variant="ghost" target="_blank">
            Download CV
          </Button>
          <Button href={SITE.whatsapp} variant="ghost" target="_blank">
            WhatsApp Me
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}
