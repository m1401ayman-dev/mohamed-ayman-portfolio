import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/ui/Arrow'
import { JourneyDesktop, type Beat } from './JourneyDesktop'

/*
 * Act I: Mohamed → inside the La Plaza model → Capital Med → fourth-floor plan → central plant →
 * one pipe → Al-Demerdash medical gas → earlier state vs final model → Selected work.
 * Figures are extracted from Mohamed's own IFC models (confirmed as his work, see DATA_SCOPE_AUDIT.md).
 * 12,000+ m² is the existing Capital Med scope metric and is shown as its own beat, not merged with the lengths.
 */
const T = 'font-semibold uppercase leading-[.82] tracking-[-.06em] text-paper'
const Big = ({ v, l, n }: { v: string; l: string; n?: string }) => (
  <div>
    <p className={`${T} whitespace-nowrap text-[clamp(4.5rem,8.2vw,10rem)] normal-case`}>{v}</p>
    <p className="mt-3 text-[clamp(1.1rem,1.5vw,1.5rem)] font-semibold text-paper">{l}</p>
    {n && <p className="mt-1 text-[.92rem] text-paper/[.66]">{n}</p>}
  </div>
)
const Note = ({ h, p }: { h: string; p?: string }) => (
  <div><p className="text-[1.05rem] font-semibold text-paper">{h}</p>{p && <p className="mt-1 text-[.92rem] leading-relaxed text-paper/[.7]">{p}</p>}</div>
)

const BEATS: Beat[] = [
  { id: 'hero', in: -1, out: .07, pos: 'hero', children: (
    <div>
      <p aria-hidden="true" className={`${T} text-[clamp(5rem,12.5vw,15rem)]`}>Mohamed<br />Ayman</p>
      <p className="mt-6 max-w-[34em] text-[clamp(1.05rem,1.3vw,1.3rem)] leading-relaxed text-paper/[.82]">Mechanical engineer based in Cairo. HVAC design and MEP BIM coordination for hospitals and large buildings across Egypt, the Gulf and the USA.</p>
    </div>) },
  { id: 'floor', in: .1, out: .19, pos: 'note', children: <Note h="One ceiling, as modelled" p="Supply, return and exhaust ductwork above the fourth floor of the La Plaza building." /> },
  { id: 'capital', in: .205, out: .24, pos: 'title', children: (
    <div>
      <h2 className={`${T} text-[clamp(6rem,14vw,17rem)]`}>Capital<br />Med</h2>
      <p className="mt-5 text-[1.1rem] text-paper/[.8]">Health Care City. HVAC BIM for the La Plaza building and the central plant, in progress.</p>
      <Link href="/projects/capital-med" className="pointer-events-auto mt-4 inline-flex items-center gap-2 font-semibold text-paper">Capital Med case study <Arrow /></Link>
    </div>) },
  { id: 'area', in: .24, out: .262, pos: 'metric', children: <Big v="12,000+ m²" l="modeled scope" n="Basement 1, Basement 2 and roof service areas." /> },
  { id: 'duct', in: .262, out: .285, pos: 'metric', children: <Big v="≈ 20 km" l="of ductwork modeled and coordinated" n="La Plaza: every floor, both basements and the service tunnel." /> },
  { id: 'ahu', in: .285, out: .315, pos: 'metric', children: <Big v="36" l="AHU systems" n="Supply air shown: 6.3 km." /> },
  { id: 'exh', in: .315, out: .345, pos: 'metric', children: <Big v="6.3 km" l="exhaust and smoke ductwork" /> },
  { id: 'fcu', in: .345, out: .375, pos: 'metric', children: <Big v="247" l="fan coil units on chilled water" n="Chilled water 1.25 km, heating hot water 1.95 km." /> },
  { id: 'plan', in: .47, out: .545, pos: 'note', children: <Note h="Fourth floor, in plan" p="Supply, return and exhaust sharing one ceiling. 2,382 air terminals modeled across the building." /> },
  { id: 'chw', in: .55, out: .6, pos: 'note', children: <Note h="The chilled water comes from one plant" p="The central services building, modeled and coordinated in the same work." /> },
  { id: 'plant1', in: .61, out: .645, pos: 'metric', children: <Big v="7 + 7" l="chillers and cooling towers" n="About 17 pumps." /> },
  { id: 'plant2', in: .645, out: .675, pos: 'metric', children: <Big v="2.41 km" l="of chilled-water piping" n="0.83 km of condenser water." /> },
  { id: 'plant3', in: .675, out: .71, pos: 'metric', children: <Big v="≈ 1,067 mm" l="largest header, outside diameter" /> },
  { id: 'ch-cm', in: .205, out: .728, pos: 'chapter', children: <p className="flex items-center gap-3 text-[.95rem] font-semibold text-paper/[.82]"><span className="inline-block h-px w-8 bg-paper/[.5]" />Capital Med Health Care City</p> },
  { id: 'handoff', in: .731, out: .754, pos: 'handoff', children: (
    <div className="-translate-x-1/2 -translate-y-1/2">
      <p className="text-[1rem] text-paper/[.8]">Next project</p>
      <p className="mt-2 text-[clamp(2.4rem,4.6vw,4.8rem)] font-semibold leading-[.95] tracking-[-.04em] text-paper"><span className="text-paper/[.55] line-through decoration-[2px]">Capital Med</span><br />Al-Demerdash Hospital</p>
      <p className="mt-3 text-[1rem] text-paper/[.85]">From a chilled-water plant to medical gas in an operating hospital.</p>
    </div>) },
  { id: 'ch-dm', in: .758, out: .985, pos: 'chapter', children: <p className="flex items-center gap-3 text-[.95rem] font-semibold text-paper/[.82]"><span className="inline-block h-px w-8 bg-paper/[.5]" />Al-Demerdash Hospital</p> },
  { id: 'dm', in: .772, out: .797, pos: 'title', children: (
    <div>
      <h2 className={`${T} text-[clamp(4.6rem,9.5vw,12rem)]`}>Al-Demerdash<br />Hospital</h2>
      <p className="mt-5 text-[1.1rem] text-paper/[.8]">Medical gas BIM coordination, floors 1 to 3. About 5.8 km of copper piping modeled and coordinated.</p>
      <Link href="/projects/demerdash-hospital" className="pointer-events-auto mt-4 inline-flex items-center gap-2 font-semibold text-paper">Al-Demerdash case study <Arrow /></Link>
    </div>) },
  { id: 'o2', in: .797, out: .817, pos: 'metric', children: <Big v="1,641 m" l="Oxygen" /> },
  { id: 'ma', in: .817, out: .837, pos: 'metric', children: <Big v="1,637 m" l="Medical air" /> },
  { id: 'mv', in: .837, out: .857, pos: 'metric', children: <Big v="1,633 m" l="Medical vacuum" /> },
  { id: 'small', in: .857, out: .874, pos: 'metric', children: <Big v="3 more" l="Surgical air 304 m, CO₂ 273 m, AGSS 279 m" /> },
  { id: 'early', in: .885, out: .907, pos: 'metric', children: <Big v="Earlier state" l="First-floor ceiling, before coordination" n="Grey: the routes as they were." /> },
  { id: 'lev', in: .907, out: .928, pos: 'metric', children: <Big v="34%" l="same route, new elevation" n="10% of segments stayed unchanged." /> },
  { id: 'route', in: .928, out: .952, pos: 'metric', children: <Big v="55%" l="modified in plan, shifted or re-routed" n="Share of pipe segments, earlier state compared with the final model of 21-09." /> },
  { id: 'final', in: .955, out: .985, pos: 'metric', children: <Big v="0 open" l="in the latest captured run" n="Third-floor test: 259 results, 254 resolved, 5 approved." /> },
  { id: 'work', in: .985, out: 2, pos: 'label', children: <p className="text-[.95rem] text-paper/[.7]">Selected work</p> },
]

const Frame = ({ src, alt, children, eager }: { src: string; alt: string; children: React.ReactNode; eager?: boolean }) => (
  <figure className="m-0">
    <div className="relative aspect-[4/3] overflow-hidden"><Image src={src} alt={alt} fill sizes="100vw" priority={eager} className="object-cover" /></div>
    <figcaption className="px-5 pt-5 sm:px-8">{children}</figcaption>
  </figure>
)
function JourneyStatic() {
  return (
    <div className="space-y-16 pb-20">
      <div className="relative h-[92svh] min-h-[560px] overflow-hidden">
        <Image src="/images/journey/hero-fragment.webp" alt="" fill priority sizes="100vw" className="object-cover object-[40%_50%] opacity-70" />
        <div className="absolute inset-x-5 bottom-[8svh] sm:inset-x-8">
          <p aria-hidden="true" className={`${T} text-[clamp(3.6rem,17.5vw,9rem)]`}>Mohamed<br />Ayman</p>
          <p className="mt-5 max-w-[30em] text-[1.05rem] leading-relaxed text-paper/[.82]">Mechanical engineer based in Cairo. HVAC design and MEP BIM coordination for hospitals and large buildings across Egypt, the Gulf and the USA.</p>
        </div>
      </div>
      <Frame src="/images/journey/capital-exploded.webp" alt="La Plaza HVAC model, floors separated, from the author's IFC export">
        <h2 className={`${T} text-[clamp(4rem,18vw,8rem)]`}>Capital Med</h2>
        <p className="mt-3 text-paper/[.8]">HVAC BIM for the La Plaza building and the central plant, in progress. 12,000+ m² modeled scope. In La Plaza: ≈ 20 km of ductwork, 36 AHU systems, 247 fan coil units and 2,382 air terminals modeled and coordinated.</p>
      </Frame>
      <Frame src="/images/journey/capital-plan-4th.webp" alt="Fourth-floor HVAC plan drawn from the model"><p className="font-semibold">Fourth floor, in plan</p><p className="text-paper/[.7]">Supply, return and exhaust sharing one ceiling.</p></Frame>
      <Frame src="/images/journey/plant-iso.webp" alt="Central chilled-water plant piping"><p className="font-semibold">The central plant</p><p className="text-paper/[.7]">7 chillers, 7 cooling towers, about 17 pumps. 2.41 km of chilled water, 0.83 km of condenser water, largest header ≈ 1,067 mm.</p></Frame>
      <Frame src="/images/journey/demerdash-iso.webp" alt="Al-Demerdash medical gas networks, floors 1 to 3">
        <h2 className={`${T} text-[clamp(3rem,12.5vw,7rem)]`}>Al-Demerdash</h2>
        <p className="mt-3 text-paper/[.8]">Medical gas BIM coordination, floors 1 to 3, about 5.8 km of copper piping. Oxygen 1,641 m, medical air 1,637 m, medical vacuum 1,633 m, surgical air 304 m, CO₂ 273 m, AGSS 279 m.</p>
      </Frame>
      <Frame src="/images/journey/demerdash-changes.webp" alt="First-floor medical gas: unchanged, re-levelled and re-routed segments">
        <p className="font-semibold">Earlier state compared with the final model</p>
        <ul className="mt-2 space-y-1 text-paper/[.8]">
          <li><span className="mr-2 inline-block h-[3px] w-4 bg-[#8a98a3] align-middle" />10% unchanged</li>
          <li><span className="mr-2 inline-block h-[3px] w-4 bg-[#E0A21E] align-middle" />34% same route, new elevation</li>
          <li><span className="mr-2 inline-block h-[3px] w-4 bg-[#e46399] align-middle" />55% modified in plan</li>
        </ul>
        <p className="mt-2 text-[.9rem] text-paper/[.66]">Share of pipe segments, first-floor ceiling. Latest captured third-floor run: 259 results, 0 open.</p>
      </Frame>
    </div>
  )
}

export function EngineeringJourney() {
  return (
    <section id="home" aria-label="Mohamed Ayman, Capital Med and Al-Demerdash" className="relative bg-ink text-paper">
      {/* One h1 for the page; the two visual name treatments below (desktop / static) are decorative. */}
      <h1 className="sr-only">Mohamed Ayman Esmail, HVAC &amp; BIM Engineer</h1>
      <div className="hidden lg:motion-safe:block"><JourneyDesktop beats={BEATS} /></div>
      <div className="lg:motion-safe:hidden"><JourneyStatic /></div>
    </section>
  )
}
