'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Project } from '@/types/project'
import { CATEGORY_LABELS } from '@/data/site'

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1], delay: (index % 6) * 0.04 }}
      className="h-full"
    >
      <Link href={`/projects/${project.slug}`} className="premium-card group block h-full bg-black">
        <div className="image-treatment relative h-[255px] w-full overflow-hidden sm:h-[285px] lg:h-[310px]">
          <Image
            src={project.cover}
            alt={project.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover saturate-[0.78] brightness-[0.78] contrast-[1.06] transition-all duration-[1000ms] ease-out group-hover:scale-[1.045] group-hover:saturate-100 group-hover:brightness-95"
          />
          <div className="absolute left-5 top-5 z-[4] border border-gold/[0.28] bg-black/[0.58] px-3.5 py-2 text-[0.56rem] font-extrabold uppercase tracking-[0.18em] text-gold backdrop-blur-md">
            {CATEGORY_LABELS[project.category]}
          </div>
          <div className="absolute bottom-0 left-0 right-0 z-[4] h-28 bg-gradient-to-t from-black/[0.86] to-transparent" />
        </div>

        <div className="relative p-7 sm:p-8 lg:p-9">
          <div className="mb-4 flex items-center justify-between gap-4 text-[0.62rem] uppercase tracking-[0.16em] text-white/[0.34]">
            <span className="flex items-center gap-2.5">
              <span className="h-px w-7 bg-gold/[0.62]" />
              {project.meta.year}
            </span>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="mb-2.5 max-w-[18rem] font-syne text-[1.25rem] font-bold leading-[1.02] tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-gold2">
            {project.shortName}
          </h3>
          <div className="mb-5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-white/[0.30]">
            {project.meta.location}, {project.meta.country}
          </div>
          <p className="mb-6 line-clamp-3 text-[0.82rem] leading-[1.78] text-white/[0.46]">{project.overview}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="border border-white/[0.085] bg-white/[0.025] px-2.5 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.10em] text-white/[0.34]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-7 flex items-center gap-3 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold opacity-75 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
            View case study
            <span className="h-px w-9 bg-gold/[0.55] transition-all duration-300 group-hover:w-14" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
