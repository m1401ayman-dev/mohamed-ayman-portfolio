import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectCard } from '@/components/project/ProjectCard'
import { getFeaturedProjects } from '@/data/projects'

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 4)

  return (
    <Section id="featured-projects" bg="black" className="blueprint-depth">
      <Reveal>
        <div className="mb-14 flex flex-col justify-between gap-9 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow">Portfolio</div>
            <h2 className="sec-heading mb-6">
              Landmark <em>projects</em>
            </h2>
            <p className="body-copy max-w-[660px]">
              A selection of the most technically demanding work — hospitals, universities, and mixed-use developments
              across Egypt and Saudi Arabia.
            </p>
          </div>
          <Link href="/projects" className="text-link shrink-0">
            View All Projects
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
        {featured.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </Section>
  )
}
