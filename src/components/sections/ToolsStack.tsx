import { SOFTWARE_ITEMS } from '@/data/site'

// Grouping is presentation only; every name still comes from SOFTWARE_ITEMS (anything not listed here appears under "Other").
const GROUPS: [string, string[]][] = [
  ['Model', ['Revit MEP', 'AutoCAD']],
  ['Coordinate', ['Navisworks', 'BIM 360']],
  ['Calculate', ['HAP', 'ACCA Manual J / D', 'Duct Sizer', 'LATS HVAC', 'Daikin Server', 'ASHRAE']],
  ['Automate', ['Dynamo / pyRevit']],
  ['Document', ['MS Office']],
]

/** Support information: five short lines, scanned in seconds. Type and spacing only. */
export function ToolsStack() {
  const present = new Set(SOFTWARE_ITEMS.map((item) => item.name))
  const grouped: [string, string[]][] = GROUPS.map(([label, names]) => [label, names.filter((n) => present.has(n))] as [string, string[]]).filter(([, names]) => names.length > 0)
  const listed = new Set(GROUPS.flatMap(([, names]) => names))
  const other = [...present].filter((n) => !listed.has(n))
  if (other.length) grouped.push(['Other', other])

  return (
    <section id="software" className="paper-space px-5 pb-14 pt-24 sm:px-8 lg:px-12 lg:pb-20 lg:pt-32">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="mb-10 text-[.95rem] font-normal text-ink/[.66]">Software</h2>
        <dl className="space-y-7 lg:space-y-8">
          {grouped.map(([label, names]) => (
            <div key={label} className="grid gap-1.5 lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:items-baseline lg:gap-8">
              <dt className="font-mono text-[.8rem] uppercase tracking-[.08em] text-ink/[.74]">{label}</dt>
              <dd className="text-[clamp(1.7rem,3.5vw,4rem)] font-medium leading-[1.08] tracking-[-.04em] text-ink">
                {names.map((name, i) => (
                  <span key={name}><span className="whitespace-nowrap">{name}</span>{i < names.length - 1 && <span className="text-ink/[.28]"> / </span>}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
