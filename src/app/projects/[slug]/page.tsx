import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PROJECTS, getProjectBySlug, getRelatedProjects } from '@/data/projects'
import { ProjectGallery } from '@/components/project/ProjectGallery'
import { ProjectCard } from '@/components/project/ProjectCard'
import { ReviewSnapshotHeader } from '@/components/project/ReviewSnapshotHeader'
import { ProjectHeroImage } from '@/components/project/ProjectHeroImage'
import { CoordinationSnapshot } from '@/components/project/CoordinationSnapshot'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ProjectSchema } from '@/components/ui/Schema'
import { CATEGORY_LABELS } from '@/data/site'
import { buildMetadata } from '@/lib/seo'
import { placeLabel } from '@/lib/utils'

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return buildMetadata({})
  return buildMetadata({ title: project.shortName, description: project.overview, path: `/projects/${project.slug}`, image: project.cover })
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  const related = getRelatedProjects(project.slug, 3)
  const lessons = project.lessons ?? []
  const nav = ['overview','snapshot','challenge','role','decisions','solutions','gallery','deliverables', ...(lessons.length ? ['lessons'] : [])]

  return (
    <>
      <ProjectSchema project={project} />
      {project.reviewSnapshots?.length ? (
        <ReviewSnapshotHeader project={project} />
      ) : (
      <section className="relative min-h-[88svh] overflow-hidden bg-ink pt-24 text-paper">
        <ProjectHeroImage src={project.cover} alt={project.name} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,30,43,.96),rgba(15,30,43,.62)_48%,rgba(15,30,43,.28)),linear-gradient(180deg,rgba(15,30,43,.18),rgba(15,30,43,.9))]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(88svh-6rem)] max-w-[1480px] items-end px-5 pb-12 sm:px-8 lg:px-16 lg:pb-16">
          <div className="w-full">
            <Breadcrumb crumbs={[{label:'Home',href:'/'},{label:'Projects',href:'/projects'},{label:project.shortName || project.name}]} className="mb-7" />
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_520px]">
              <div>
                <div className="section-label mb-4 text-paper/[.65]">{CATEGORY_LABELS[project.category]}</div>
                <h1 className="max-w-[980px] text-[clamp(3rem,7vw,7.7rem)] font-semibold leading-[.88] tracking-[-.065em] text-paper">{project.name}</h1>
                <p className="mt-6 max-w-[760px] text-[1rem] leading-8 text-paper/[.68]">{project.overview}</p>
              </div>
              <div className="project-title-block grid-cols-2">
                <div><span className="tb-label">Project</span><span className="tb-value">{project.shortName}</span></div>
                <div><span className="tb-label">Location</span><span className="tb-value">{placeLabel(project.meta)}</span></div>
                <div><span className="tb-label">Year</span><span className="tb-value">{project.meta.year}</span></div>
                <div><span className="tb-label">Status</span><span className="tb-value">{project.meta.status === 'completed' ? 'Completed' : 'In progress'}</span></div>
                <div><span className="tb-label">Scale</span><span className="tb-value">{project.meta.scale ?? 'Project scope'}</span></div>
                <div><span className="tb-label">Category</span><span className="tb-value">{CATEGORY_LABELS[project.category]}</span></div>
                <div className="col-span-2"><span className="tb-label">Drawn by</span><span className="tb-value">Mohamed Ayman</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      <section className="paper-space border-t border-ink/[.15] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-16">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 border-l border-ink/[.15] pl-5" aria-label="Case study sections">
              <div className="mb-4 font-mono text-[.75rem] text-ink/[.66]">Case study index</div>
              {nav.map((id) => <a key={id} href={`#${id}`} className="block py-2 text-[.86rem] capitalize text-ink/[.66] hover:text-ink">{id}</a>)}
            </nav>
          </aside>

          <div className="min-w-0">
            <section id="overview" className="scroll-mt-28 border-b border-ink/[.15] pb-16">
              <div className="section-label mb-4">Overview</div>
              <h2 className="sec-heading max-w-[900px] text-ink">Project scope</h2>
              <p className="mt-7 max-w-[820px] text-[1.05rem] leading-8 text-ink/[.70]">{project.overview}</p>
              {project.stats.length > 0 && <div className="mt-9 grid border-l border-t border-ink/[.15] sm:grid-cols-2 xl:grid-cols-4">{project.stats.map((s) => <div key={s.label} className="border-b border-r border-ink/[.15] p-5"><div className="text-[1.5rem] font-semibold tracking-[-.04em] text-ink">{s.value}</div><div className="mt-2 font-mono text-[.75rem] text-ink/[.66]">{s.label}</div></div>)}</div>}
            </section>

            <CoordinationSnapshot project={project} />

            <section id="challenge" className="scroll-mt-28 border-b border-ink/[.15] py-16">
              <div className="section-label mb-4">Challenge</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">What made the coordination difficult</h2>
              <div className="mt-8 space-y-0 border-t border-ink/[.15]">{project.challenges.map((c,i) => <div key={i} className="grid gap-4 border-b border-ink/[.15] py-5 sm:grid-cols-[46px_1fr]"><span className="font-mono text-[.75rem] text-clash">{String(i+1).padStart(2,'0')}</span><p className="max-w-[820px] text-[.98rem] leading-8 text-ink/[.68]">{c}</p></div>)}</div>
            </section>

            <section id="role" className="scroll-mt-28 border-b border-ink/[.15] py-16">
              <div className="section-label mb-4">My role</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">Hands-on project contribution</h2>
              <p className="mt-7 max-w-[850px] text-[1.05rem] leading-8 text-ink/[.70]">{project.role}</p>
            </section>

            <section id="decisions" className="scroll-mt-28 border-b border-ink/[.15] py-16">
              <div className="section-label mb-4">Engineering decisions</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">Scope translated into buildable systems</h2>
              <div className="mt-8 grid border-l border-t border-ink/[.15] md:grid-cols-2">{project.scope.map((item) => <div key={item.title} className="border-b border-r border-ink/[.15] p-5 sm:p-6"><div className="mb-3 text-[1rem] font-semibold text-ink">{item.title}</div><p className="text-[.92rem] leading-7 text-ink/[.66]">{item.description}</p></div>)}</div>
            </section>

            <section id="solutions" className="scroll-mt-28 border-b border-ink/[.15] py-16">
              <div className="section-label mb-4">Solutions</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">How it was resolved</h2>
              <div className="mt-8 space-y-0 border-t border-ink/[.15]">{project.solutions.map((s,i) => <div key={i} className="grid gap-4 border-b border-ink/[.15] py-5 sm:grid-cols-[46px_1fr]"><span className="font-mono text-[.75rem] text-resolved">✓</span><p className="max-w-[820px] text-[.98rem] leading-8 text-ink/[.68]">{s}</p></div>)}</div>
            </section>

            <section id="gallery" className="scroll-mt-28 border-b border-ink/[.15] py-16">
              <div className="section-label mb-4">Gallery</div>
              <h2 className="mb-8 text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">Drawings and model views</h2>
              <div className="[&_figcaption]:text-ink/[.66]"><ProjectGallery images={project.gallery} /></div>
            </section>

            <section id="deliverables" className={`scroll-mt-28 py-16 ${lessons.length ? 'border-b border-ink/[.15]' : ''}`}>
              <div className="section-label mb-4">Deliverables</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">Issued work</h2>
              <ul className="mt-8 grid border-l border-t border-ink/[.15] sm:grid-cols-2">{project.deliverables.map((d) => <li key={d} className="border-b border-r border-ink/[.15] p-5 text-[.94rem] leading-7 text-ink/[.68]">{d}</li>)}</ul>
            </section>

            {lessons.length > 0 && <section id="lessons" className="scroll-mt-28 py-16">
              <div className="section-label mb-4">Lessons learned</div>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] font-semibold tracking-[-.05em] text-ink">Coordination compounds</h2>
              <div className="mt-8 space-y-4">{lessons.map((lesson,i) => <div key={lesson} className="grid gap-4 border-t border-ink/[.15] pt-5 sm:grid-cols-[46px_1fr]"><span className="font-mono text-[.75rem] text-resolved">{String(i+1).padStart(2,'0')}</span><p className="max-w-[820px] text-[.98rem] leading-8 text-ink/[.68]">{lesson}</p></div>)}</div>
            </section>}
          </div>
        </div>
      </section>

      {related.length > 0 && <section className="model-space py-20 sm:py-24"><div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-16"><div className="section-label mb-4">Related projects</div><h2 className="mb-10 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Continue exploring</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((p,i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div></div></section>}

      <section className="paper-space border-t border-ink/[.15] py-16"><div className="mx-auto flex max-w-[1480px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-16"><div><div className="section-label mb-2">Next step</div><h2 className="text-2xl font-semibold tracking-[-.035em] text-ink">Have a similar project?</h2></div><Link href="/contact" className="ink-button">Discuss a project</Link></div></section>
    </>
  )
}
