'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useCounter } from '@/hooks/useCounter'
import { Button } from '@/components/ui/Button'
import { getFeaturedProjects } from '@/data/projects'
import { SITE } from '@/data/site'

const HERO_STATS = [
  { label: 'Projects', targetNum: 8, animated: true, suffix: '+' },
  { label: 'Years', targetNum: 3, animated: true, suffix: '+' },
  { label: 'LOD', value: '350–400', animated: false },
  { label: 'Countries', targetNum: 2, animated: true, suffix: '' },
]

function StatItem({ stat }: { stat: typeof HERO_STATS[0] }) {
  const { count, ref } = useCounter(stat.targetNum ?? 0)
  return (
    <div className="group min-w-[7.5rem] border-l border-white/[0.075] pl-5 first:border-l-0 first:pl-0 sm:pl-6">
      <div className="font-syne text-[2.15rem] font-extrabold leading-none tracking-[-0.07em] text-gold-gradient transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-[2.7rem]">
        {stat.animated ? (
          <>
            <span ref={ref}>{count}</span>
            {stat.suffix}
          </>
        ) : (
          stat.value
        )}
      </div>
      <div className="mt-2.5 text-[0.6rem] font-extrabold uppercase tracking-[0.19em] text-white/[0.34]">
        {stat.label}
      </div>
    </div>
  )
}

const fade = (delay: number, y = 24) => ({
  initial: { opacity: 0, y, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] as const, delay },
})

export function Hero() {
  const featured = getFeaturedProjects()
  const coverProject = featured[0]

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 technical-grid opacity-[0.18] [mask-image:radial-gradient(circle_at_28%_24%,black,transparent_64%)]" />
      <div className="pointer-events-none absolute inset-0 soft-vignette" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full bg-[radial-gradient(circle_at_20%_85%,rgba(200,168,75,0.12),transparent_32rem)]" />

      <div className="relative z-[2] grid min-h-screen grid-cols-1 lg:grid-cols-[0.94fr_1.06fr]">
        <div className="flex flex-col justify-center px-5 pb-16 pt-[calc(78px+76px)] sm:px-8 lg:px-16 lg:pb-20 lg:pt-[calc(84px+96px)]">
          <motion.div
            {...fade(0.08)}
            className="mb-8 flex items-center gap-3.5 text-[0.64rem] font-extrabold uppercase tracking-[0.25em] text-gold"
          >
            <span className="h-px w-10 bg-gold shadow-[0_0_22px_rgba(200,168,75,0.55)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_22px_rgba(200,168,75,0.85)]" />
            Available for International Projects
          </motion.div>

          <motion.div {...fade(0.16)} className="mb-6 max-w-[840px]">
            <h1 className="font-syne font-extrabold leading-[0.9] tracking-[-0.075em] text-white text-balance">
              <span className="block" style={{ fontSize: 'clamp(3.65rem, 6.9vw, 7.7rem)' }}>
                HVAC BIM
              </span>
              <span
                className="block font-cormorant font-light italic tracking-[-0.02em] text-gold"
                style={{ fontSize: 'clamp(2.75rem, 4.95vw, 5.65rem)' }}
              >
                Coordination, Resolved.
              </span>
            </h1>
          </motion.div>

          <motion.p {...fade(0.24)} className="body-copy mb-11 max-w-[610px] text-[clamp(.98rem,1.24vw,1.11rem)]">
            Full-cycle MEP coordination, clash-free BIM models, and precision HVAC engineering — for hospitals,
            campuses, hotels, and landmark developments across Egypt and the GCC.
          </motion.p>

          <motion.div {...fade(0.32)} className="mb-14 flex flex-wrap gap-3.5 sm:mb-16">
            <Button href={`/projects/${coverProject.slug}`} className="min-w-[180px]">
              View Case Study
            </Button>
            <Button href="/contact" variant="ghost" className="min-w-[180px]">
              Discuss a Project
            </Button>
            <Button href={SITE.cv.onePage} variant="ghost" target="_blank" className="min-w-[180px]">
              Download CV
            </Button>
          </motion.div>

          <motion.div
            {...fade(0.42)}
            className="grid grid-cols-2 gap-y-8 border-t border-white/[0.08] pt-9 sm:flex sm:flex-wrap sm:gap-x-0 lg:max-w-[680px]"
          >
            {HERO_STATS.map((stat) => (
              <StatItem key={stat.label} stat={stat} />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.018, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.08, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="relative min-h-[62vh] px-5 pb-7 sm:px-8 lg:min-h-full lg:px-12 lg:pb-12 lg:pt-[calc(84px+42px)]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.82),transparent_26%,rgba(5,5,5,0.18)_100%)] lg:bg-[linear-gradient(90deg,rgba(5,5,5,0.58),transparent_40%,rgba(5,5,5,0.18)_100%)]" />

          <div className="relative grid h-full min-h-[56vh] grid-rows-[1fr_auto] gap-4 lg:min-h-0">
            <div className="art-frame image-treatment min-h-[430px] lg:min-h-0">
              <Image
                src={coverProject.cover}
                alt={coverProject.name}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover opacity-100 saturate-[0.94] contrast-[1.08] brightness-[1.08] transition-transform duration-[2200ms] ease-out hover:scale-[1.018]"
              />
              <div className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(circle_at_58%_22%,rgba(255,255,255,0.11),transparent_34%),radial-gradient(circle_at_70%_18%,transparent,rgba(0,0,0,0.26)_72%),linear-gradient(180deg,transparent,rgba(0,0,0,0.32))]" />
              <div className="absolute left-5 top-5 z-[5] hidden border border-white/[0.10] bg-black/[0.42] px-4 py-2 text-[0.58rem] font-extrabold uppercase tracking-[0.18em] text-white/[0.44] backdrop-blur-xl sm:block">
                Coordinated / Revit MEP / IFC
              </div>
              <Link
                href={`/projects/${coverProject.slug}`}
                className="group absolute bottom-5 left-5 right-5 z-[5] border border-gold/[0.20] bg-black/[0.72] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.42)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-gold/[0.52] sm:left-auto sm:right-6 sm:w-[326px]"
              >
                <span className="mb-2.5 block text-[0.59rem] font-extrabold uppercase tracking-[0.2em] text-white/[0.34]">
                  Featured case study
                </span>
                <strong className="mb-1.5 block font-syne text-[1.16rem] font-bold leading-tight tracking-[-0.035em] text-gold">
                  {coverProject.shortName}
                </strong>
                <span className="text-[0.78rem] leading-relaxed text-white/[0.52]">
                  {coverProject.meta.location}, {coverProject.meta.country} · {coverProject.meta.year}
                </span>
                <span className="mt-4 block h-px w-10 bg-gold/[0.50] transition-all duration-300 group-hover:w-20 group-hover:bg-gold2" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {coverProject.gallery.slice(1, 3).map((img, index) => (
                <div key={img.src} className="art-frame image-treatment h-[142px] sm:h-[180px] lg:h-[190px]">
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="object-cover opacity-[0.82] saturate-[0.72] contrast-[1.03] transition-transform duration-[1600ms] ease-out hover:scale-[1.035]"
                  />
                  <div className="absolute left-4 top-4 z-[5] text-[0.58rem] font-extrabold uppercase tracking-[0.16em] text-white/[0.42]">
                    0{index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
