'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { GalleryImage } from '@/types/project'

// The Lightbox (and the framer-motion code path it pulls in) is only ever needed after a click; it has
// nothing to show at first paint, so its chunk is fetched and executed only once a caption is opened.
const Lightbox = dynamic(() => import('@/components/ui/Lightbox').then((m) => m.Lightbox), { ssr: false })

const SIZE_CLASS: Record<string, string> = {
  lg: 'sm:col-span-2 h-[340px] sm:h-[470px] lg:h-[560px]',
  md: 'h-[300px] sm:h-[365px]',
  sm: 'h-[250px] sm:h-[305px]',
}
const CATEGORY_LABELS: Record<string,string>={render:'Renders',hvac:'HVAC',chw:'Chilled water',bim:'BIM 3D',plumbing:'Plumbing',vrv:'VRV'}

export function ProjectGallery({images}:{images:GalleryImage[]}){
  const[filter,setFilter]=useState('all');const[lbSrc,setLbSrc]=useState<string|null>(null);const[lbCap,setLbCap]=useState('')
  const categories=['all',...Array.from(new Set(images.map(i=>i.category)))]
  const filtered=filter==='all'?images:images.filter(i=>i.category===filter)
  return <div>
    {categories.length>2&&<div className="mb-8 flex flex-wrap gap-2 border-y border-ink/[.15] py-3">{categories.map(cat=><button key={cat} type="button" onClick={()=>setFilter(cat)} aria-pressed={filter===cat} className={`min-h-11 rounded-md border px-4 text-[.82rem] font-medium transition-colors ${filter===cat?'border-resolved bg-resolved/[.10] text-ink':'border-ink/[.15] text-ink/[.66] hover:border-ink/[.30] hover:text-ink'}`}>{cat==='all'?'All':CATEGORY_LABELS[cat]??cat}</button>)}</div>}
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">{filtered.map((img,i)=><button key={`${img.src}-${i}`} type="button" onClick={()=>{setLbSrc(img.src);setLbCap(img.caption)}} className={`group relative cursor-zoom-in overflow-hidden border border-ink/[.15] bg-ink text-left ${SIZE_CLASS[img.size??'md']}`}>
      <Image src={img.src} alt={img.caption} fill sizes="(min-width:1024px) 50vw,(min-width:640px) 50vw,100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"/>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/92 to-transparent p-5 pt-16"><span className="text-[.82rem] leading-6 text-paper/[.80]">{img.caption}</span></div>
      <div className="absolute right-3 top-3 bg-ink/[.80] px-2 py-1 font-mono text-[.75rem] text-paper/[.55]">{String(i+1).padStart(2,'0')}</div>
    </button>)}</div>
    <Lightbox src={lbSrc} caption={lbCap} items={filtered.map((i)=>({src:i.src,caption:i.caption}))} onClose={()=>setLbSrc(null)}/>
  </div>
}
