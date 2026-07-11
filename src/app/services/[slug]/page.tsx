import { notFound } from 'next/navigation'
import { SERVICES, getServiceBySlug } from '@/data/services'
import { PROJECTS } from '@/data/projects'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectCard } from '@/components/project/ProjectCard'
import { Button } from '@/components/ui/Button'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return buildMetadata({})
  return buildMetadata({
    title: service.title,
    description: service.longDescription,
    path: `/services/${service.slug}`,
  })
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedProjects = PROJECTS.filter((p) => service.relatedProjectSlugs.includes(p.slug))

  return (
    <>
      <Section className="blueprint-depth pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="black">
        <Breadcrumb
          crumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
          className="mb-10"
        />
        <Reveal>
          <div className="mb-10 flex flex-col gap-7 sm:flex-row sm:items-end sm:gap-8">
            <span className="flex h-[4.25rem] w-[4.25rem] items-center justify-center border border-gold/[0.25] bg-gold/[0.065] text-3xl shadow-[0_20px_70px_rgba(200,168,75,0.08)] sm:h-20 sm:w-20">
              {service.icon}
            </span>
            <div>
              <div className="mb-4 text-[0.64rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                Service {service.number}
              </div>
              <h1 className="sec-heading">{service.title}</h1>
            </div>
          </div>
          <p className="body-copy mb-14 max-w-3xl">{service.longDescription}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-12 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
            {service.items.map((item, i) => (
              <div key={item} className="premium-card flex items-start gap-4 bg-ink2 p-5 text-[0.86rem] leading-relaxed text-white/[0.60] sm:p-6">
                <span className="mt-0.5 font-syne text-[1.3rem] font-extrabold leading-none tracking-[-0.06em] text-gold-gradient">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item}
              </div>
            ))}
          </div>
          <Button href="/contact">Enquire About This Service →</Button>
        </Reveal>
      </Section>

      {relatedProjects.length > 0 && (
        <Section bg="ink">
          <Reveal>
            <div className="mb-14 max-w-4xl lg:mb-16">
              <div className="eyebrow">Applied On</div>
              <h2 className="sec-heading">Related projects</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {relatedProjects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
