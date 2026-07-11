const MARQUEE_ITEMS = [
  { text: 'HVAC Design', hi: true },
  { text: 'BIM Coordination', hi: false },
  { text: 'Revit MEP', hi: true },
  { text: 'Navisworks', hi: false },
  { text: 'Clash Detection', hi: true },
  { text: 'AutoCAD', hi: false },
  { text: 'Chilled Water Systems', hi: true },
  { text: 'Daikin VRV', hi: false },
  { text: 'Shop Drawings', hi: true },
  { text: 'HAP Load Calc', hi: false },
  { text: '4D–7D BIM', hi: true },
  { text: 'MEP Coordination', hi: false },
]

export function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-black/[0.90] py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`whitespace-nowrap px-10 text-[0.62rem] font-extrabold uppercase tracking-[0.24em] ${
                item.hi ? 'text-gold opacity-95' : 'text-white/[0.20]'
              }`}
            >
              {item.text}
            </span>
            <span className="text-white/[0.10]">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
