'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function BackToTop(){
  const[show,setShow]=useState(false)
  useEffect(()=>{const f=()=>setShow(window.scrollY>700);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[])
  if(!show)return null
  return <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})} aria-label="Back to top" className="fixed bottom-5 right-5 z-[200] grid h-12 w-12 place-items-center rounded-md border border-paper/[.18] bg-ink/[.92] text-paper transition-colors hover:border-resolved hover:text-resolved sm:bottom-8 sm:right-8"><ArrowUp size={18}/></button>
}
