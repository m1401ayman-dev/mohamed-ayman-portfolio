import type { ProjectMeta } from '@/types/project'

export function ProjectMetaTable({ meta }: { meta: ProjectMeta }) {
  const rows: [string, string | undefined][] = [
    ['Client', meta.client],
    ['Developer', meta.developer],
    ['Contractor', meta.contractor],
    ['Consultant', meta.consultant],
    ['Location', `${meta.location}, ${meta.country}`],
    ['Year', meta.year],
    ['Status', meta.status === 'completed' ? 'Completed' : 'In Progress'],
    ['Scale', meta.scale],
  ].filter(([, v]) => Boolean(v)) as [string, string][]

  return (
    <div className="premium-surface divide-y divide-white/[0.075] p-2.5">
      {rows.map(([label, val]) => (
        <div key={label} className="grid grid-cols-[112px_1fr] gap-5 px-3.5 py-[1.125rem] sm:grid-cols-[148px_1fr] sm:px-5">
          <span className="text-[0.59rem] font-extrabold uppercase tracking-[0.17em] text-white/[0.30]">{label}</span>
          <span className="text-[0.86rem] font-medium leading-relaxed text-white/[0.74]">{val}</span>
        </div>
      ))}
    </div>
  )
}
