import Link from 'next/link'
import { cn } from '@/lib/utils'

export interface BreadcrumbCrumb { label:string; href?:string }
export function Breadcrumb({crumbs,className}:{crumbs:BreadcrumbCrumb[];className?:string}){
  return <nav aria-label="Breadcrumb" className={cn('font-mono text-[.75rem] text-paper/50',className)}><ol className="flex flex-wrap items-center gap-2">{crumbs.map((crumb,i)=>{const last=i===crumbs.length-1;return <li key={`${crumb.label}-${i}`} className="flex items-center gap-2">{i>0&&<span aria-hidden className="text-paper/30">/</span>}{crumb.href&&!last?<Link href={crumb.href} className="hover:text-resolved focus-visible:outline-resolved">{crumb.label}</Link>:<span className={last?'text-resolved':''}>{crumb.label}</span>}</li>})}</ol></nav>
}
