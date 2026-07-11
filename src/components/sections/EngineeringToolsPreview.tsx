import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Gauge, LayoutGrid, Wind } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

export function EngineeringToolsPreview() {
  return (
    <Section bg="ink" className="blueprint-depth">
      <Reveal>
        <div className="mb-12 max-w-4xl">
          <div className="eyebrow">Engineering Tools &amp; Automation</div>
          <h2 className="sec-heading mb-6">Engineering logic turned into <em>usable workflows.</em></h2>
          <p className="body-copy max-w-[720px]">Interactive tools that connect HVAC design judgement, BIM coordination, and presentation-ready technical reporting.</p>
        </div>
      </Reveal>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal direction="left">
          <div className="premium-card overflow-hidden bg-black">
            <div className="relative aspect-[16/9] border-b border-white/[0.08]">
              <Image src="/images/tools/hvac-simulator-preview.svg" alt="HVAC Air Distribution Simulator interface preview" fill className="object-cover" sizes="(max-width:1024px) 100vw, 62vw" />
              <div className="absolute left-5 top-5 border border-gold/[0.45] bg-black/80 px-3 py-2 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-gold backdrop-blur">Portfolio Edition · Preliminary Tool</div>
            </div>
            <div className="p-7 sm:p-9">
              <div className="mb-3 font-syne text-2xl font-extrabold tracking-[-0.04em] text-white">AirGrid Pro v5</div>
              <p className="mb-7 max-w-3xl text-[0.9rem] leading-[1.8] text-white/[0.52]">Early-stage diffuser placement, occupied-zone comfort mapping, supply/return balance, custom layouts, multi-room studies, and engineering reports.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/tools/hvac-air-distribution-simulator#launch" className="inline-flex items-center gap-2 bg-gold px-5 py-3 font-syne text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-black transition hover:bg-gold2">Launch Tool <ArrowUpRight size={15}/></Link>
                <Link href="/tools/hvac-air-distribution-simulator" className="inline-flex items-center border border-white/[0.14] px-5 py-3 font-syne text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-white/[0.72] transition hover:border-gold hover:text-gold">Technical Details</Link>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {[{icon:Wind,title:'Airflow intelligence',text:'Velocity, throw, coverage and balance indicators.'},{icon:LayoutGrid,title:'CAD-like layout',text:'Custom supply, return, exhaust and obstruction placement.'},{icon:Gauge,title:'Transparent methodology',text:'Visible assumptions, warnings and preliminary limitations.'}].map((item,i)=><Reveal key={item.title} delay={i*.05}><div className="premium-card h-full bg-black p-6"><item.icon className="mb-5 text-gold" size={24}/><div className="mb-2 font-syne text-sm font-bold text-white">{item.title}</div><p className="text-[0.78rem] leading-7 text-white/[0.42]">{item.text}</p></div></Reveal>)}
        </div>
      </div>
    </Section>
  )
}
