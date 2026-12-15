import Image from 'next/image'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { MarkShape } from '@/components/ui/Brand'

/**
 * Portrait slot. A real, verified photo dropped at public/images/about/portrait.jpg (4:5 or portrait, 1600 px or more on the
 * long edge) replaces the placeholder automatically; no generated or stock portrait is ever used. Until then the absence is
 * deliberate: a graded paper frame with viewfinder corners, a quiet MA monogram and a two-word caption. It is decorative
 * (hidden from assistive technology) so it never reads as a missing image.
 */
export function PortraitSlot({ className = '' }: { className?: string }) {
  const hasPortrait = existsSync(path.join(process.cwd(), 'public', 'images', 'about', 'portrait.jpg'))
  return (
    <div data-portrait aria-hidden={hasPortrait ? undefined : true} className={`relative aspect-[4/5] overflow-hidden ${hasPortrait ? 'bg-ink2' : 'bg-[linear-gradient(180deg,#E9E3D8_0%,#DCD5C8_100%)]'} ${className}`}>
      {hasPortrait ? (
        <Image src="/images/about/portrait.jpg" alt="Mohamed Ayman Esmail" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-[50%_14%]" />
      ) : (
        <>
          {['left-5 top-5 border-l border-t', 'right-5 top-5 border-r border-t', 'bottom-5 left-5 border-b border-l', 'bottom-5 right-5 border-b border-r'].map((c) => (
            <span key={c} className={`absolute h-7 w-7 border-ink/[.38] ${c}`} />
          ))}
          <div className="absolute inset-0 grid place-items-center pt-[6%]"><MarkShape className="w-[56%] text-ink/[.11]" /></div>
          <div className="absolute inset-x-9 bottom-9 flex items-end justify-between text-[.85rem] text-ink/[.6]"><span>Professional portrait</span><span>Cairo, Egypt</span></div>
        </>
      )}
    </div>
  )
}
