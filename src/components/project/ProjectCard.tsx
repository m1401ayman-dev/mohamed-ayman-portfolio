'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'
import { CATEGORY_LABELS } from '@/data/site'

export function ProjectCard({ project }: { project: Project; index?: number }) {
  return (
    <Link href={`/projects/${project.slug}`} data-cursor-label="View case study" className="group block h-full border border-paper/[.15] bg-ink text-paper">
      <div className="relative h-[260px] overflow-hidden sm:h-[300px]">
        <Image src={project.cover} alt={project.name} fill sizes="(min-width:1024px) 33vw,(min-width:640px) 50vw,100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 bg-ink/[.85] px-3 py-2 font-mono text-[.75rem] text-paper/[.70]">{CATEGORY_LABELS[project.category]}</span>
        {project.latest && <span className="absolute right-4 top-4 border border-resolved/[.50] bg-ink/[.88] px-3 py-2 font-mono text-[.75rem] text-resolved">New case study</span>}
      </div>
      <div className="p-5 sm:p-6">
        <h2 className="text-[1.45rem] font-semibold leading-[1.02] tracking-[-.04em] transition-transform duration-300 group-hover:translate-x-1">{project.shortName}</h2>
        <p className="mt-4 line-clamp-2 text-[.9rem] leading-7 text-paper/[.60]">{project.overview}</p>
        <div className="project-title-block mt-6 grid-cols-2 transition-transform duration-300 group-hover:translate-x-1">
          <div><span className="tb-label">Location</span><span className="tb-value">{project.meta.location}</span></div>
          <div><span className="tb-label">Year</span><span className="tb-value">{project.meta.year}</span></div>
          <div><span className="tb-label">Category</span><span className="tb-value">{CATEGORY_LABELS[project.category]}</span></div>
          <div><span className="tb-label">Status</span><span className="tb-value">{project.meta.status === 'completed' ? 'Completed' : 'In progress'}</span></div>
          <div className="col-span-2"><span className="tb-label">Drawn by</span><span className="tb-value">Mohamed Ayman</span></div>
        </div>
      </div>
    </Link>
  )
}
