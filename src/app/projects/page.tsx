import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectsGrid } from '@/components/project/ProjectsGrid'
import { PROJECTS } from '@/data/projects'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Projects',
  description:
    'HVAC and BIM coordination projects across medical, residential, commercial, education, and mixed-use developments in Egypt and Saudi Arabia.',
  path: '/projects',
})

export default function ProjectsPage() {
  return (
    <Section className="blueprint-depth pt-[calc(78px+72px)] lg:pt-[calc(84px+92px)]" bg="black">
      <Reveal>
        <div className="mb-14 max-w-5xl lg:mb-16">
          <div className="eyebrow">Portfolio</div>
          <h1 className="sec-heading mb-7">
            Landmark <em>projects</em>
          </h1>
          <p className="body-copy max-w-[680px]">
            {PROJECTS.length} projects across Egypt and Saudi Arabia — hospitals, universities, luxury compounds,
            and commercial developments.
          </p>
        </div>
      </Reveal>
      <ProjectsGrid />
    </Section>
  )
}
