'use client'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ProjectCard } from '@/components/project/ProjectCard'
import { PROJECTS } from '@/data/projects'
import { CATEGORY_LABELS } from '@/data/site'

const FILTER_KEYS = ['all', 'medical', 'residential', 'commercial', 'education', 'mixed-use', 'training']

export function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2.5 border-y border-white/[0.08] py-4">
        {FILTER_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveFilter(key)}
            aria-pressed={activeFilter === key}
            className={`border px-4 py-2.5 font-inter text-[0.61rem] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 ${
              activeFilter === key
                ? 'border-gold/[0.72] bg-gold/[0.105] text-gold2 shadow-[0_14px_46px_rgba(200,168,75,0.10)]'
                : 'border-white/[0.10] bg-white/[0.015] text-white/[0.34] hover:border-gold/[0.50] hover:bg-gold/[0.05] hover:text-gold'
            }`}
          >
            {CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="premium-surface py-16 text-center text-sm text-white/[0.38]">No projects in this category yet.</p>
      )}
    </div>
  )
}
