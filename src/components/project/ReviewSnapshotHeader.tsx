import Image from 'next/image'
import type { Project } from '@/types/project'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { CATEGORY_LABELS } from '@/data/site'
import { placeLabel } from '@/lib/utils'

const timeFromISO = (iso: string) => iso.slice(11,19)

export function ReviewSnapshotHeader({ project }: { project: Project }) {
  const snapshots = project.reviewSnapshots
  if (!snapshots || snapshots.length < 2) return null
  const latest = snapshots[snapshots.length - 1]
  const modelOverview = `/images/projects/${project.slug}/release/model-overview.webp`
  const finalStatus = `/images/projects/${project.slug}/release/final-status.webp`
  const workflow = project.tags.filter((tag) => tag === 'Revit MEP' || tag === 'Navisworks').join(' + ') || project.tags.slice(0, 2).join(' + ')

  return (
    <section className="relative overflow-hidden bg-ink pt-24 text-paper">
      <div className="pointer-events-none absolute inset-0 technical-grid opacity-[.08]" />
      <div className="relative mx-auto max-w-[1580px] px-5 pb-14 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-12">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: project.shortName || project.name }]} className="mb-8" />
        <div className="grid gap-10 lg:grid-cols-[.42fr_.58fr] lg:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[.75rem] text-paper/[.55]"><span className="border border-resolved/[.42] px-3 py-2 text-resolved">New case study</span><span>{CATEGORY_LABELS[project.category]}</span></div>
            <h1 className="max-w-[900px] text-[clamp(3.2rem,6.2vw,7rem)] font-semibold leading-[.86] tracking-[-.064em] text-paper">{project.name}</h1>
            <p className="mt-6 max-w-[760px] text-[1rem] leading-8 text-paper/[.68]">{project.overview}</p>
            <div className="mt-8 grid grid-cols-[auto_1fr] items-end gap-5 border-y border-paper/[.15] py-5">
              <div className="text-[clamp(5rem,10vw,9rem)] font-semibold leading-[.72] tracking-[-.08em] text-resolved tabular-nums">{latest.open}</div>
              <div className="pb-1"><div className="text-[1.15rem] font-semibold">open in the latest captured run</div><div className="mt-2 font-mono text-[.75rem] leading-5 text-paper/[.58]">{latest.testName} · {timeFromISO(latest.capturedAtISO)} · {latest.total} total<br/>{latest.resolved} resolved + {latest.approved} approved = {latest.closed} closed</div></div>
            </div>
          </div>

          <div className="border border-paper/[.14] bg-[#09151e] p-3">
            <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[.75rem] text-paper/[.58]"><span>Latest captured evidence</span><span>{latest.testName} · {timeFromISO(latest.capturedAtISO)}</span></div>
            <div className="relative aspect-[4/1] overflow-hidden bg-paper">
              <Image src={finalStatus} alt={`Latest captured ${latest.testName} clash status — ${latest.open} open`} fill sizes="(min-width:1024px) 58vw,94vw" className="object-contain" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-[.44fr_.56fr]">
              <div className="relative aspect-[967/765] overflow-hidden border border-paper/[.10] bg-paper p-2"><Image src={modelOverview} alt={`${project.shortName} federated model context`} fill sizes="(min-width:1024px) 22vw,90vw" className="object-contain" /></div>
              <div className="flex flex-col justify-between border border-paper/[.10] p-4">
                <div><div className="font-mono text-[.75rem] text-paper/[.58]">Evidence note</div><p className="mt-3 text-[.86rem] leading-6 text-paper/[.62]">The latest capture uses a different visible test name and total from the earlier Test 1 captures. It is therefore presented as the latest captured run, not as proof of final project close-out.</p></div>
                <div className="mt-5 font-mono text-[.75rem] text-paper/[.58]">Captured 10 Sep 2026 · local time shown in source</div>
              </div>
            </div>
          </div>
        </div>

        <div className="project-title-block mt-8 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
          <div><span className="tb-label">Project</span><span className="tb-value">{project.shortName}</span></div>
          <div><span className="tb-label">Location</span><span className="tb-value">{placeLabel(project.meta)}</span></div>
          <div><span className="tb-label">Year</span><span className="tb-value">{project.meta.year}</span></div>
          <div><span className="tb-label">Scope</span><span className="tb-value">{project.meta.scale ?? project.category}</span></div>
          <div><span className="tb-label">Workflow</span><span className="tb-value">{workflow}</span></div>
          <div><span className="tb-label">Drawn by</span><span className="tb-value">Mohamed Ayman</span></div>
          <div><span className="tb-label">Status</span><span className="tb-value">Latest case study</span></div>
        </div>
      </div>
    </section>
  )
}
