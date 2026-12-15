import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS } from '@/data/projects'
import type { Project } from '@/types/project'
import { CATEGORY_LABELS } from '@/data/site'
import { Arrow } from '@/components/ui/Arrow'

/** First clause of the role text: what Mohamed did, in one line. */
const lead = (role: string) => role.split(/\s[—–]\s|\.\s/)[0].replace(/[.,]$/, '')

export function ProjectsIndex() {
  const main = PROJECTS.filter(p => (p.tier ?? 'main') === 'main')
  const remote = PROJECTS.filter(p => p.tier === 'remote')
  return (
    <section aria-labelledby="index-title" className="bg-ink px-6 pb-28 pt-24 text-paper sm:px-[4vw]">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-paper/20 pb-6">
          <h2 id="index-title" className="text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-none tracking-[-.03em]">All projects</h2>
          <p className="text-paper/[.66]">{main.length + remote.length} projects in Egypt, Saudi Arabia, Qatar, the UAE and the USA</p>
        </div>
        <Group items={main} />
        {remote.length > 0 && (
          <>
            <div className="mb-6 mt-20 flex flex-wrap items-end justify-between gap-4 border-b border-paper/20 pb-5">
              <h3 className="text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold leading-none tracking-[-.02em]">Remote &amp; smaller scopes</h3>
              <p className="text-paper/[.66]">Freelance design, calculations and QTO, delivered remotely</p>
            </div>
            <Group items={remote} />
          </>
        )}
      </div>
    </section>
  )
}

function Group({ items }: { items: Project[] }) {
  return (
    <ol className="divide-y divide-paper/15">
      {items.map(p => (
        <li key={p.slug}>
        <Link href={`/projects/${p.slug}`} className="group grid gap-x-8 gap-y-1 py-6 transition-colors hover:bg-paper/[.03] md:grid-cols-[112px_minmax(0,3fr)_minmax(0,5fr)_minmax(0,2fr)] md:items-center">
          <span className="relative hidden aspect-[16/10] w-[112px] overflow-hidden rounded-md bg-paper/[.06] md:block"><Image src={p.cover} alt="" fill sizes="112px" className="object-cover opacity-80 transition-opacity group-hover:opacity-100" /></span>
          <span className="text-[clamp(1.35rem,2vw,1.8rem)] font-semibold leading-tight tracking-[-.02em]">{p.shortName}</span>
          <span className="text-[.98rem] leading-relaxed text-paper/[.74]">{lead(p.role)}</span>
          <span className="flex items-center justify-between gap-3 text-[.92rem] text-paper/[.6] md:justify-end">
            <span>{CATEGORY_LABELS[p.category] ?? p.category}, {p.meta.location}, {p.meta.year}</span>
            <span className="translate-x-0 opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100"><Arrow /></span>
          </span>
        </Link>
        </li>
      ))}
    </ol>
  )
}
