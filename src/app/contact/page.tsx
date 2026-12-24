import { ContactForm } from '@/components/sections/ContactForm'
import { SITE } from '@/data/site'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Reach out to discuss your HVAC design or BIM coordination project. Based in Cairo — available for projects in Egypt and the Gulf, remotely or on site, and remotely in the USA.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <section className="paper-space paper-grid px-5 pb-20 pt-36 sm:px-8 lg:px-16 lg:pb-24 lg:pt-44">
      <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[.78fr_1.22fr]">
        <div>
          <div className="section-label mb-4">Contact</div>
          <h1 className="text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.9] tracking-[-.065em] text-ink">Discuss a project.</h1>
          <p className="mt-7 max-w-[520px] text-[1rem] leading-8 text-ink/[.66]">
            Available for HVAC BIM, coordination, shop-drawing and VRV engineering scopes in Egypt and the Gulf, remotely or on site, and for US projects remotely.
          </p>
          <dl className="mt-8 space-y-5 text-[1rem]">
            <div>
              <dt className="text-[.82rem] text-ink/[.66]">WhatsApp</dt>
              <dd className="mt-1"><a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-resolved underline-offset-4">{SITE.phone}</a></dd>
            </div>
            <div>
              <dt className="text-[.82rem] text-ink/[.66]">Email</dt>
              <dd className="mt-1"><a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline decoration-resolved underline-offset-4">{SITE.email}</a></dd>
            </div>
            <div>
              <dt className="text-[.82rem] text-ink/[.66]">Need a quote for a package?</dt>
              <dd className="mt-1"><a href={SITE.business.url} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-resolved underline-offset-4">{SITE.business.name}</a></dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
