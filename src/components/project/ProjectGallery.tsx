'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Lightbox } from '@/components/ui/Lightbox'
import type { GalleryImage } from '@/types/project'

const SIZE_CLASS: Record<string, string> = {
  lg: 'sm:col-span-2 h-[340px] sm:h-[470px] lg:h-[560px]',
  md: 'h-[300px] sm:h-[365px]',
  sm: 'h-[250px] sm:h-[305px]',
}

const CATEGORY_LABELS: Record<string, string> = {
  render: 'Renders',
  hvac: 'HVAC',
  chw: 'Chilled Water',
  bim: 'BIM 3D',
  plumbing: 'Plumbing',
  vrv: 'VRV',
}

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState('all')
  const [lbSrc, setLbSrc] = useState<string | null>(null)
  const [lbCap, setLbCap] = useState('')

  const categories = ['all', ...Array.from(new Set(images.map((i) => i.category)))]
  const filtered = filter === 'all' ? images : images.filter((i) => i.category === filter)

  return (
    <div>
      {categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2.5 border-y border-white/[0.08] py-4">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`border px-4 py-2.5 font-inter text-[0.6rem] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 ${
                filter === cat
                  ? 'border-gold/[0.72] bg-gold/[0.105] text-gold2 shadow-[0_14px_46px_rgba(200,168,75,0.10)]'
                  : 'border-white/[0.10] bg-white/[0.015] text-white/[0.34] hover:border-gold/[0.50] hover:text-gold'
              }`}
            >
              {cat === 'all' ? 'All' : CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
        {filtered.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            type="button"
            onClick={() => {
              setLbSrc(img.src)
              setLbCap(img.caption)
            }}
            className={`art-frame image-treatment group relative cursor-zoom-in overflow-hidden text-left transition-all duration-500 hover:-translate-y-1 hover:border-gold/[0.32] hover:shadow-[0_34px_110px_rgba(0,0,0,0.42)] ${
              SIZE_CLASS[img.size ?? 'md']
            }`}
          >
            <Image
              src={img.src}
              alt={img.caption}
              fill
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover brightness-[0.84] saturate-[0.78] contrast-[1.08] transition-all duration-[1000ms] ease-out group-hover:scale-[1.035] group-hover:brightness-100 group-hover:saturate-100"
            />
            <div className="absolute left-5 top-5 z-[4] border border-white/[0.10] bg-black/[0.46] px-3 py-1.5 text-[0.56rem] font-extrabold uppercase tracking-[0.16em] text-white/[0.42] backdrop-blur-lg">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="absolute bottom-0 left-0 right-0 z-[4] translate-y-3 bg-gradient-to-t from-black/[0.92] via-black/[0.62] to-transparent p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block max-w-xl text-[0.76rem] font-medium leading-relaxed tracking-[0.08em] text-white/[0.84]">
                {img.caption}
              </span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox src={lbSrc} caption={lbCap} onClose={() => setLbSrc(null)} />
    </div>
  )
}
