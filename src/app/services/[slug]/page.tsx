import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SERVICES, getServiceBySlug } from '@/data/services'
import { PROJECTS } from '@/data/projects'
import { ProjectCard } from '@/components/project/ProjectCard'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { buildMetadata } from '@/lib/seo'
import Link from 'next/link'

export function generateStaticParams(){return SERVICES.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=getServiceBySlug(slug);if(!service)return buildMetadata({});return buildMetadata({title:service.title,description:service.longDescription,path:`/services/${service.slug}`})}

export default async function ServiceDetailPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const service=getServiceBySlug(slug); if(!service) notFound()
  const related=PROJECTS.filter(p=>service.relatedProjectSlugs.includes(p.slug))
  return <>
    <section className="model-space technical-grid px-5 pb-20 pt-36 sm:px-8 lg:px-16 lg:pb-24 lg:pt-44"><div className="mx-auto max-w-[1480px]"><Breadcrumb crumbs={[{label:'Home',href:'/'},{label:'Services',href:'/services'},{label:service.title}]} className="mb-8"/><div className="font-mono text-[.75rem] text-resolved">Service {service.number}</div><h1 className="mt-4 max-w-[1000px] text-[clamp(3rem,7vw,7.2rem)] font-semibold leading-[.9] tracking-[-.065em]">{service.title}</h1><p className="mt-7 max-w-[800px] text-[1.03rem] leading-8 text-paper/[.68]">{service.longDescription}</p></div></section>
    <section className="paper-space border-y border-ink/[.15] py-20 sm:py-24"><div className="mx-auto grid max-w-[1480px] gap-12 px-5 sm:px-8 lg:grid-cols-[.45fr_.55fr] lg:px-16"><div><div className="section-label mb-4">Scope</div><h2 className="text-[2.2rem] font-semibold tracking-[-.045em] text-ink">What is included</h2><Link href="/contact" className="ink-button mt-8">Enquire about this service</Link></div><div className="border-t border-ink/[.15]">{service.items.map(item=><div key={item} className="border-b border-ink/[.15] py-5 text-[1rem] leading-7 text-ink/[.68]">{item}</div>)}</div></div></section>
    {related.length>0&&<section className="model-space py-20 sm:py-24"><div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-16"><div className="section-label mb-4">Applied on</div><h2 className="mb-10 text-3xl font-semibold tracking-[-.04em]">Related projects</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></div></section>}
  </>
}
