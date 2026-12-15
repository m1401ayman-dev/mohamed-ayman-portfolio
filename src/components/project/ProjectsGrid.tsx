'use client'

import { useState } from 'react'
import { ProjectCard } from '@/components/project/ProjectCard'
import { PROJECTS } from '@/data/projects'
import { CATEGORY_LABELS } from '@/data/site'

const FILTER_KEYS = ['all', 'medical', 'residential', 'commercial', 'education', 'mixed-use', 'training']

export function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState('all')
  const filtered = activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2 border-y border-paper/[.15] py-4">
        {FILTER_KEYS.map((key) => (
          <button key={key} type="button" onClick={() => setActiveFilter(key)} aria-pressed={activeFilter === key} className={`min-h-11 rounded-md border px-4 text-[.82rem] font-medium transition-colors ${activeFilter === key ? 'border-resolved bg-resolved/[.10] text-paper' : 'border-paper/[.15] text-paper/[.55] hover:border-paper/[.30] hover:text-paper'}`}>
            {CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}
      </div>
      {filtered.length === 0 && <p className="border border-paper/[.15] py-16 text-center text-sm text-paper/[.55]">No projects in this category yet.</p>}
    </div>
  )
}
