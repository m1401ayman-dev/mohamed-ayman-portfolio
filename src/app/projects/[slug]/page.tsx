import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PROJECTS, getProjectBySlug, getRelatedProjects } from '@/data/projects'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectMetaTable } from '@/components/project/ProjectMetaTable'
import { ProjectGallery } from '@/components/project/ProjectGallery'
import { CoordinationSnapshot } from '@/components/project/CoordinationSnapshot'
import { ProjectCard } from '@/components/project/ProjectCard'
import { Button } from '@/components/ui/Button'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ProjectSchema } from '@/components/ui/Schema'
import { CATEGORY_LABELS } from '@/data/site'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return buildMetadata({})
  return buildMetadata({
    title: project.shortName,
    description: project.overview,
    path: `/projects/${project.slug}`,
    image: project.cover,
  })
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const related = getRelatedProjects(project.slug, 3)
  const lessons = [
    'Resolve ceiling-zone conflicts before documentation becomes site instruction.',
    'Model discipline is only valuable when paired with clear drawing hierarchy and decision traceability.',
    'Early coordination between architecture, structure, and MEP reduces rework more than late-stage clash reports.',
  ]

  return (
    <>
      <ProjectSchema project={project} />
      <section className="image-treatment relative flex min-h-[86vh] items-end overflow-hidden pt-[78px] lg:pt-[84px]">
        <Image
          src={project.cover}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-[0.68] saturate-[0.78] contrast-[1.08]"
        />
        <div className="absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.78)_78%,#050505),radial-gradient(circle_at_72%_18%,transparent,rgba(0,0,0,0.58)_66%),linear-gradient(90deg,rgba(5,5,5,0.88),transparent_56%)]" />
        <div className="pointer-events-none absolute inset-0 z-[4] technical-grid opacity-[0.14] [mask-image:radial-gradient(circle_at_26%_44%,black,transparent_64%)]" />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
          <Breadcrumb
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/projects' },
              { label: project.shortName || project.name },
            ]}
            className="mb-7"
          />
          <Reveal>
            <div className="eyebrow">{CATEGORY_LABELS[project.category]}</div>
            <h1 className="mb-7 max-w-6xl font-syne text-[clamp(2.8rem,6.6vw,6.2rem)] font-extrabold leading-[0.9] tracking-[-0.074em] text-white text-balance">
              {project.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex border border-white/[0.11] bg-black/[0.42] px-4 py-2.5 text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-white/[0.64] backdrop-blur-xl">
                {project.meta.location}, {project.meta.country} · {project.meta.year}
              </p>
              <p className="inline-flex border border-gold/[0.24] bg-gold/[0.07] px-4 py-2.5 text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-gold backdrop-blur-xl">
                {project.meta.status === 'completed' ? 'Completed' : 'In Progress'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Section bg="ink">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[1.05fr_0.82fr] lg:gap-24">
          <Reveal direction="left">
            <div className="eyebrow">Overview</div>
            <h2 className="sec-heading mb-8">Project scope</h2>
            <p className="body-copy max-w-[720px]">{project.overview}</p>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <div className="mb-6 flex items-center justify-between gap-6">
              <div className="eyebrow mb-0">Project Details</div>
              <span className="kicker-number">Case / {project.slug === 'capital-med' ? '01' : 'Study'}</span>
            </div>
            <ProjectMetaTable meta={project.meta} />
          </Reveal>
        </div>

        {project.stats.length > 0 && (
          <Reveal delay={0.12}>
            <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-20 lg:gap-4">
              {project.stats.map((stat) => (
                <div key={stat.label} className="premium-card bg-black px-4 py-8 text-center sm:py-10">
                  <div className="mb-3 font-syne text-[2.1rem] font-extrabold leading-none tracking-[-0.065em] text-gold-gradient sm:text-[2.65rem]">
                    {stat.value}
                  </div>
                  <div className="mx-auto max-w-[12rem] px-2 text-[0.6rem] font-bold uppercase leading-relaxed tracking-[0.15em] text-white/[0.36]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </Section>

      <Section bg="black" className="blueprint-depth">
        <CoordinationSnapshot project={project} />
      </Section>

      <Section bg="black" className="blueprint-depth">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-24">
          <Reveal direction="left">
            <div className="sticky top-32">
              <div className="eyebrow">Challenge</div>
              <h2 className="sec-heading mb-7">What made this hard</h2>
              <p className="body-copy max-w-md">
                The value of coordination appears in the details: congested spaces, moving references, and decisions
                that must remain buildable under pressure.
              </p>
            </div>
          </Reveal>
          <div className="space-y-3">
            {project.challenges.map((c, i) => (
              <Reveal key={i} direction="right" delay={i * 0.05}>
                <div className="premium-card grid gap-5 bg-ink2 p-6 sm:grid-cols-[80px_1fr] sm:p-8">
                  <div className="font-syne text-[2.4rem] font-extrabold leading-none tracking-[-0.08em] text-white/[0.08]">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <p className="text-[0.96rem] leading-[1.85] text-white/[0.58]">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="ink">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.52fr_0.48fr] lg:gap-24">
          <Reveal direction="left">
            <div className="eyebrow">My Role</div>
            <h2 className="sec-heading mb-8">Hands-on coordination</h2>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <div className="premium-surface p-6 sm:p-8 lg:p-10">
              <p className="body-copy max-w-[720px] text-[1.02rem]">{project.role}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section bg="black">
        <Reveal>
          <div className="mb-14 max-w-4xl lg:mb-16">
            <div className="eyebrow">Engineering Decisions</div>
            <h2 className="sec-heading mb-7">Scope translated into buildable systems</h2>
            <p className="body-copy max-w-[680px]">
              Each drawing decision was treated as a construction decision: annotated, coordinated, and structured for
              consultant review and contractor execution.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {project.scope.map((item, i) => (
            <Reveal key={item.title} delay={(i % 6) * 0.04}>
              <div className="premium-card h-full bg-ink2 p-7 sm:p-8">
                <div className="mb-7 flex items-center justify-between gap-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-gold/[0.22] bg-gold/[0.055] text-2xl">
                    {item.icon}
                  </span>
                  <span className="kicker-number">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="mb-3 font-syne text-[1rem] font-bold tracking-[-0.025em] text-white">{item.title}</div>
                <div className="text-[0.82rem] leading-[1.8] text-white/[0.42]">{item.description}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section bg="ink" className="blueprint-depth">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-24">
          <Reveal direction="left">
            <div className="sticky top-32">
              <div className="eyebrow">Solutions</div>
              <h2 className="sec-heading mb-7">How it was resolved</h2>
              <p className="body-copy max-w-md">
                The solution was not decorative documentation. It was a controlled coordination workflow that moved
                decisions upstream.
              </p>
            </div>
          </Reveal>
          <div className="space-y-3">
            {project.solutions.map((s, i) => (
              <Reveal key={i} direction="right" delay={i * 0.05}>
                <div className="premium-card flex gap-5 bg-black p-6 sm:p-8">
                  <span className="mt-1 flex h-7 w-7 flex-none items-center justify-center border border-gold/[0.36] bg-gold/[0.06] text-[0.74rem] font-bold text-gold">
                    ✓
                  </span>
                  <p className="text-[0.96rem] leading-[1.85] text-white/[0.58]">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="black">
        <Reveal>
          <div className="mb-14 max-w-5xl lg:mb-16">
            <div className="eyebrow">Gallery</div>
            <h2 className="sec-heading mb-7">
              Renders &amp; <em>technical drawings</em>
            </h2>
            <p className="body-copy max-w-[680px]">
              Plans and model views are presented as project evidence — not decoration — with emphasis on coordination,
              scale, and construction readiness.
            </p>
          </div>
        </Reveal>
        <ProjectGallery images={project.gallery} />
      </Section>

      <Section bg="ink">
        <Reveal>
          <div className="mb-14 max-w-4xl lg:mb-16">
            <div className="eyebrow">Deliverables</div>
            <h2 className="sec-heading mb-7">Issued work</h2>
            <p className="body-copy max-w-[680px]">
              The final output was structured for review, coordination, and site execution — clear enough for
              consultants, contractors, and client teams to align around.
            </p>
          </div>
        </Reveal>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
          {project.deliverables.map((d, i) => (
            <Reveal key={i} delay={(i % 6) * 0.04}>
              <li className="premium-card flex h-full items-start gap-4 bg-black p-5 sm:p-6">
                <span className="mt-2 h-px w-7 flex-none bg-gold/[0.80]" />
                <span className="text-[0.86rem] leading-[1.75] text-white/[0.54]">{d}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section bg="black" className="blueprint-depth">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-24">
          <Reveal direction="left">
            <div className="eyebrow">Lessons Learned</div>
            <h2 className="sec-heading mb-7">Precision compounds</h2>
            <p className="body-copy max-w-md">
              Every coordinated project improves the next one. The most premium outcome is not visual polish — it is
              fewer surprises on site.
            </p>
          </Reveal>
          <div className="space-y-3">
            {lessons.map((lesson, i) => (
              <Reveal key={lesson} direction="right" delay={i * 0.05}>
                <div className="premium-card grid gap-5 bg-ink2 p-6 sm:grid-cols-[80px_1fr] sm:p-8">
                  <span className="font-syne text-[2.4rem] font-extrabold leading-none tracking-[-0.08em] text-gold-gradient opacity-80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[0.96rem] leading-[1.85] text-white/[0.58]">{lesson}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="ink" className="technical-grid">
        <Reveal className="premium-surface mx-auto max-w-3xl px-6 py-14 text-center sm:px-10 lg:px-14 lg:py-16">
          <h2 className="sec-heading mb-8">
            Have a similar <em>project</em>?
          </h2>
          <p className="body-copy mx-auto mb-10 max-w-xl">
            Let&apos;s discuss how the same discipline can be applied to your development.
          </p>
          <Button href="/contact">Start a Conversation →</Button>
        </Reveal>
      </Section>

      {related.length > 0 && (
        <Section bg="black">
          <Reveal>
            <div className="mb-14 max-w-4xl lg:mb-16">
              <div className="eyebrow">Related Projects</div>
              <h2 className="sec-heading">Continue exploring</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
