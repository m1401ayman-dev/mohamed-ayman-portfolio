import type { Project } from '@/types/project'

const IMG = (slug: string, file: string) => `/images/projects/${slug}/${file}`

export const PROJECTS: Project[] = [
  // ════════════════════════════════════════════════
  {
    slug: 'capital-med',
    name: 'Capital Med Health Care City',
    shortName: 'Capital Med',
    category: 'medical',
    tags: ['Revit MEP', 'Navisworks', 'AutoCAD', 'Chilled Water', 'Clash Detection'],
    cover: IMG('capital-med', 'exterior-aerial-day.jpg'),
    featured: true,
    coordinationSnapshot: [
      { value: '12,000+', label: 'm² coordinated scope', note: 'Basement 1, Basement 2 and roof service areas' },
      { value: 'HVAC', label: 'Air-side systems', note: 'Duct routing, air distribution and service-zone coordination' },
      { value: 'CHW / HWS', label: 'Hydronic networks', note: 'Chilled water and heating water piping modeled for documentation' },
      { value: 'Revit + CAD', label: 'Final delivery', note: 'Coordinated model and shop drawing exports' },
    ],
    meta: {
      client: 'Egyptians for Health Care Services',
      developer: 'Cairo for Investment & Real Estate (Shaker Group)',
      contractor: 'Progress Engineering Co.',
      location: 'Cairo',
      country: 'Egypt',
      year: '2025–2026',
      status: 'in-progress',
      scale: 'A0 Sheets · 1:200 · Multi-floor',
    },
    overview:
      'A multi-building health care city requiring full HVAC and piping coordination across multiple basement levels, with zero tolerance for construction clashes. The most technically demanding project in the portfolio — combining HVAC composite planning, chilled and heating water hydraulics, and full BIM coordination on a live medical construction site.',
    role:
      'Responsible for HVAC composite shop drawings across all floors, chilled and heating water pipe sizing and routing, and Revit MEP modeling of structural and mechanical elements for clash detection. Also modeled the Central Services Building plant (chillers, cooling towers and pump station) and coordinated 36 AHUs with the chilled and hot water systems across 4 floors.',
    challenges: [
      'Coordinating HVAC ductwork with CHW/HW piping across congested basement ceiling zones with minimal clearance',
      'Pipe sizes ranging from DN20 to DN400 needed simultaneous routing without clashing against structural beams',
      'Multiple consulting disciplines (structural, architectural, MEP) updating models concurrently',
    ],
    solutions: [
      'Built a fully coordinated Revit MEP model referencing live structural and architectural models',
      'Ran iterative Navisworks clash detection passes per floor before issuing shop drawings',
      'Documented hydraulic calculations per riser to validate pipe sizing against flow requirements up to 209 L/s',
    ],
    deliverables: [
      'HVAC composite plans for 2nd Basement, 1st Basement, and Roof levels',
      'CHW and HW pipe layouts with full flow-rate and BOP annotations',
      'Riser and valve room section details',
      'Coordinated Revit MEP 3D model (structural slab + chiller piping)',
      'Building walkthrough video extracted for client review',
      'Central Services Building plant model: chillers, cooling towers and pump station',
    ],
    stats: [
      { value: '36',    label: 'AHUs Coordinated' },
      { value: 'DN400', label: 'Max CHW Pipe Diameter' },
      { value: '209',   label: 'L/s Maximum Flow Rate' },
      { value: 'A0',    label: 'Sheet Size · 1:200 Scale' },
    ],
    scope: [
      { icon: '📐', title: 'HVAC Composite Plans', description: 'Full duct layout — supply, return & exhaust — for all floors. CFM annotations, BOD levels, duct sizing.' },
      { icon: '💧', title: 'CHW & HW Pipe Systems', description: 'Complete chilled and heating water piping — DN20 to DN400 — with flow rates, BOP levels, hydraulic calcs.' },
      { icon: '🔍', title: 'Clash Detection', description: 'Multi-discipline coordination in Navisworks — HVAC vs structure vs architecture.' },
      { icon: '📄', title: 'Shop Drawing Package', description: 'Full drawing package on A0 sheets, submitted for contractor review.' },
      { icon: '🏗️', title: 'BIM 3D Model', description: 'Revit MEP model — fully tagged, scheduled, and coordinated. Walkthrough video extracted.' },
      { icon: '📊', title: 'Hydraulic Calculations', description: 'Pipe sizing, pump selection, pressure drop analysis for CHW and HW systems.' },
    ],
    gallery: [
      { src: IMG('capital-med', 'exterior-aerial-day.jpg'),   caption: 'Capital Med Healthcare City — daytime exterior master view', category: 'render', size: 'lg' },
      { src: IMG('capital-med', 'csb-central-plant-3d.webp'),  caption: 'Central Services Building — chiller and cooling tower plant · Revit', category: 'bim', size: 'lg' },
      { src: IMG('capital-med', 'csb-pump-station-3d.webp'),   caption: 'Central Services Building — pump station · Revit', category: 'bim', size: 'lg' },
      { src: IMG('capital-med', 'exterior-aerial-night.jpg'), caption: 'Capital Med Healthcare City — night exterior master view', category: 'render', size: 'lg' },
      { src: IMG('capital-med', 'exterior-street-day.jpg'),   caption: 'Capital Med — street-level exterior perspective', category: 'render', size: 'md' },
      { src: IMG('capital-med', 'exterior-campus-entry.jpg'), caption: 'Capital Med — campus entry exterior view', category: 'render', size: 'md' },
      { src: IMG('capital-med', 'hvac-4th-floor.jpg'),       caption: '4th Floor HVAC Composite Plan · 1:75', category: 'hvac', size: 'lg' },
      { src: IMG('capital-med', 'hvac-2nd-floor.jpg'),       caption: '2nd Floor HVAC Composite Plan · 1:75', category: 'hvac', size: 'lg' },
      { src: IMG('capital-med', 'hvac-bs2.jpg'),              caption: 'HVAC Layout — 2nd Basement · 1:200', category: 'hvac', size: 'md' },
      { src: IMG('capital-med', 'chw-pipe-bs2.jpg'),          caption: 'CHW Pipe Layout — 2nd Basement', category: 'chw', size: 'md' },
      { src: IMG('capital-med', 'hw-pipe-bs2.jpg'),           caption: 'HW Pipe Layout — 2nd Basement', category: 'chw', size: 'md' },
      { src: IMG('capital-med', 'chw-detail.jpg'),            caption: 'CHW Detailed Pipe System, BS2', category: 'chw', size: 'sm' },
      { src: IMG('capital-med', 'hvac-bs1.jpg'),              caption: 'HVAC Layout — 1st Basement', category: 'hvac', size: 'md' },
      { src: IMG('capital-med', 'pipe-bs1.jpg'),              caption: 'Pipe Layout — 1st Basement', category: 'chw', size: 'md' },
      { src: IMG('capital-med', 'chw-hw-bs1.jpg'),            caption: 'CHW/HW Riser, BS1 Floor Plan', category: 'chw', size: 'sm' },
      { src: IMG('capital-med', 'chw-section-1.jpg'),         caption: 'CHW Pipe Section Detail, BS2', category: 'chw', size: 'sm' },
      { src: IMG('capital-med', 'chw-section-2.jpg'),         caption: 'Riser Section BS1–BS2', category: 'chw', size: 'sm' },
      { src: IMG('capital-med', 'roof-hvac.jpg'),             caption: 'Roof Level HVAC & Pipe Layout', category: 'hvac', size: 'md' },
      { src: IMG('capital-med', 'bim-structural-slab.jpg'),   caption: 'Structural Slab & Column Model · Revit', category: 'bim', size: 'sm' },
      { src: IMG('capital-med', 'bim-chiller-pipe.jpg'),      caption: 'Chiller Pipe Header — 3D Revit Detail', category: 'bim', size: 'sm' },
    ],
  },


  // ════════════════════════════════════════════════
  {
    slug: 'demerdash-hospital',
    name: 'Al-Demerdash Hospital — Medical Gas BIM Coordination',
    shortName: 'Al-Demerdash Hospital',
    category: 'medical',
    tags: ['Revit MEP', 'Navisworks', 'Medical Gas', 'Clash Detection', 'BIM Coordination'],
    cover: IMG('demerdash-hospital', 'release/model-overview.webp'),
    featured: true,
    reviewSnapshots: [
      { label: 'A', testName: 'Test 1', capturedAtISO: '2026-09-10T03:54:49', total: 257, open: 59, closed: 198, resolved: 197, approved: 1, image: IMG('demerdash-hospital', 'clash-review-02.webp') },
      { label: 'B', testName: 'Test 1', capturedAtISO: '2026-09-10T03:59:30', total: 257, open: 52, closed: 205, resolved: 204, approved: 1, image: IMG('demerdash-hospital', 'clash-review-01.webp') },
      { label: 'C', testName: '3RD-Floor', capturedAtISO: '2026-09-10T05:21:46', total: 259, open: 0, closed: 259, resolved: 254, approved: 5, image: IMG('demerdash-hospital', 'release/final-status.webp') },
    ],
    meta: {
      client: 'Al-Demerdash Hospital',
      location: 'Cairo',
      country: 'Egypt',
      year: '2026',
      status: 'completed',
      scale: 'Floors 1–3 + typical 5th–7th floor · Federated MEP',
    },
    overview:
      'BIM coordination for the medical gas systems on floors 1 to 3 of Al-Demerdash Hospital, about 5.8 km of copper piping across oxygen, medical air, medical vacuum, surgical air, CO₂ and anaesthetic gas scavenging. The work centered on reviewing a federated MEP model in Navisworks, resolving spatial conflicts in congested hospital zones, and updating pipe routes and elevations in Revit before final model delivery.',
    role:
      'Modeled and coordinated the medical gas networks and federated all MEP trades for floors 1 to 3 and a typical 5th to 7th floor. Federated the architecture, HVAC, fire, plumbing, drainage, electrical and medical-gas models, reviewed clashes against linked architectural, structural, and MEP models, adjusted routes and elevations in Revit, and delivered the updated coordinated model.',
    challenges: [
      'Resolving medical-gas pipe conflicts inside dense hospital ceiling zones without creating new clashes with ductwork, structure, or adjacent services',
      'Maintaining usable service elevations and routing continuity while working against linked architectural, structural, and MEP models',
      'Closing repeated groups of related clashes efficiently rather than treating every clash as an isolated issue',
    ],
    solutions: [
      'Grouped related clashes by zone and service relationship to resolve recurring coordination patterns faster',
      'Adjusted medical-gas pipe routes and elevations directly in Revit, then re-ran Navisworks clash tests to verify the revisions',
      'Reviewed revised layouts against surrounding services and structural constraints before issuing the updated model',
    ],
    deliverables: [
      'Updated coordinated Revit model for the medical-gas scope',
      'Navisworks clash review and resolution workflow',
      'Revised medical-gas routes and elevations for congested coordination zones',
      'Coordination evidence and clash-status snapshots for portfolio documentation',
    ],
    stats: [
      { value: '1–3', label: 'Floors Coordinated' },
      { value: '259', label: 'Clash Results in Latest Captured Test' },
      { value: '0', label: 'Open Clashes in Latest Captured Test' },
      { value: 'Revit + NWD', label: 'Coordination Workflow' },
    ],
    scope: [
      { icon: '🏥', title: 'Hospital BIM Coordination', description: 'Medical-gas coordination on floors 1 to 3 within a dense multi-discipline hospital environment.' },
      { icon: '🧪', title: 'Medical Gas Modeling', description: 'Pipe routing and elevation adjustments developed and coordinated in Revit.' },
      { icon: '🔍', title: 'Clash Detection', description: 'Navisworks review against linked architectural, structural, ductwork, and surrounding MEP services.' },
      { icon: '✅', title: 'Issue Resolution', description: 'Related clash groups resolved through route, level, and clearance adjustments followed by re-testing.' },
    ],
    gallery: [
      { src: IMG('demerdash-hospital', 'release/model-overview.webp'), caption: 'Federated hospital model overview used for third-floor coordination context', category: 'bim', size: 'lg' },
      { src: IMG('demerdash-hospital', 'release/final-status.webp'), caption: 'Latest captured 3RD-Floor status crop — 259 total, 259 closed, 0 open', category: 'bim', size: 'lg' },
      { src: IMG('demerdash-hospital', '01-federated-model-navisworks.webp'), caption: 'Federated multi-trade model in Navisworks', category: 'bim', size: 'md' },
      { src: IMG('demerdash-hospital', '02-federated-model-3d.webp'), caption: 'Federated model — 3D view', category: 'bim', size: 'md' },
      { src: IMG('demerdash-hospital', '03-clash-review-1.webp'), caption: 'Clash review in Navisworks', category: 'bim', size: 'lg' },
      { src: IMG('demerdash-hospital', '04-clash-review-2.webp'), caption: 'Clash review in Navisworks', category: 'bim', size: 'lg' },
      { src: IMG('demerdash-hospital', '05-final-clash-status-259-closed.webp'), caption: 'Final clash status — 259 clashes closed', category: 'bim', size: 'md' },
      { src: IMG('demerdash-hospital', 'clash-review-01.webp'), caption: 'Navisworks Clash Detective — intermediate coordination review snapshot with 257 clash results', category: 'bim', size: 'lg' },
      { src: IMG('demerdash-hospital', 'clash-review-02.webp'), caption: 'Earlier Navisworks coordination snapshot used to document review progress', category: 'bim', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'qatar-residential-mep-shop-drawings',
    name: 'Qatar Residential Buildings — MEP Shop Drawings',
    shortName: 'Qatar Residential',
    category: 'residential',
    tags: ['MEP Shop Drawings', 'AutoCAD', 'HVAC', 'Fire Fighting', 'Fire Alarm', 'Plumbing', 'Electrical', 'RFI Management'],
    cover: IMG('qatar-residential-mep-shop-drawings', '01-basement-carpark-exhaust.webp'),
    meta: { location: 'Qatar', country: 'Qatar', year: '2026', status: 'in-progress', scale: '4 buildings · 279 sheets' },
    overview:
      'Four residential buildings in Qatar, each with a basement car park, ground-floor showrooms, apartments on the upper floors, a penthouse and a roof. The MEP shop drawings cover every trade: HVAC and car park ventilation, plumbing and drainage, fire fighting, fire alarm, electrical, low current and builder’s work, issued for approval in two packages in October and November 2026.',
    role:
      'Produced the full MEP shop drawing set for four residential buildings, from the basement car park to the roof. Every open design question is clouded on the sheet with a proposed solution and logged in a per-trade RFI register, so the consultant can approve or answer it in place.',
    challenges: [
      'The design drawings left many routes, sizes and device locations open, and the shop drawings had to be issued without waiting for every answer',
      'Deep transfer beams under the ground slab crossed the main duct and pipe routes in the basement',
      'The first basement sheets had more than 12,000 text items too small to read when printed at A3',
    ],
    solutions: [
      'Drew a proposed solution for each open item, clouded it and listed it in an RFI register on the same sheet',
      'Checked every high-level MEP route against the transfer beams and marked each crossing with negative clearance before issue',
      'Answered 274 independent review comments (167 fixed, 55 drawn as proposals, 28 raised as RFIs) and cut undersized text from 12,444 items to 52',
    ],
    deliverables: [
      '279 MEP shop drawing sheets for approval: basement, ground, first, second, penthouse and roof',
      'Per-trade RFI registers with clouded proposals on the sheets',
      'Duct, grille, equipment and device schedules on each sheet',
      'Beam versus MEP clash check for the basement, plus technical queries',
    ],
    stats: [
      { value: '279', label: 'Shop Drawing Sheets' },
      { value: '4', label: 'Residential Buildings' },
      { value: '274', label: 'Review Comments Closed Out' },
      { value: '8', label: 'MEP Trades' },
    ],
    scope: [
      { icon: '🌀', title: 'HVAC & Car Park Ventilation', description: 'Split and ducted units, car park exhaust and supply with jet-fan layouts, duct and grille schedules.' },
      { icon: '🧯', title: 'Fire Fighting & Fire Alarm', description: 'Dry risers, landing valves, extinguishers, addressable loops and device schedules.' },
      { icon: '🚿', title: 'Plumbing & Drainage', description: 'Water supply, drainage and rain water routes with risers from basement to roof.' },
      { icon: '⚡', title: 'Electrical & Low Current', description: 'Lighting, power, low current and builder’s work drawings coordinated with the other trades.' },
      { icon: '📝', title: 'RFI Management', description: 'Every open design item proposed on the sheet and tracked in a register.' },
    ],
    gallery: [
      { src: IMG('qatar-residential-mep-shop-drawings', '01-basement-carpark-exhaust.webp'), caption: 'Basement car park exhaust: ductwork, fans, duct and grille schedules and RFI register', category: 'hvac', size: 'lg' },
      { src: IMG('qatar-residential-mep-shop-drawings', '02-ground-fire-alarm.webp'), caption: 'Ground floor fire alarm: addressable loop, device schedule and open RFIs', category: 'bim', size: 'lg' },
      { src: IMG('qatar-residential-mep-shop-drawings', '03-ground-fire-fighting.webp'), caption: 'Ground floor fire fighting: dry riser schematic, landing valve and extinguisher details', category: 'bim', size: 'md' },
      { src: IMG('qatar-residential-mep-shop-drawings', '04-plumbing.webp'), caption: 'Plumbing shop drawing with clouded proposals', category: 'plumbing', size: 'md' },
      { src: IMG('qatar-residential-mep-shop-drawings', '05-beam-clash-check.webp'), caption: 'Basement transfer beams against high-level MEP routes, with every negative-clearance crossing marked', category: 'bim', size: 'md' },
    ],
  },
  // ════════════════════════════════════════════════
  {
    slug: 'skh-office-hq-riyadh',
    name: 'Office HQ, Riyadh — Full MEP Design',
    shortName: 'Office HQ Riyadh',
    category: 'commercial',
    tags: ['MEP Design', 'HVAC', 'Plumbing', 'Fire Fighting', 'HAP', 'Elite Fire', 'Revit MEP', 'AutoCAD', 'SBC'],
    cover: IMG('skh-office-hq-riyadh', 'hvac-duct-layout.webp'),
    meta: { location: 'Riyadh', country: 'Saudi Arabia', year: '2026', status: 'in-progress', scale: '2 halls · HVAC, plumbing & fire · Rev 06' },
    overview:
      'Headquarters office fit-out in two halls of an existing building in Riyadh: executive offices, a boardroom and majlis, meeting and training rooms, prayer rooms and a large open-plan office and exhibition space. The full mechanical design (HVAC, water supply, drainage, condensate and fire fighting) was designed to the Saudi Building Code and issued with a calculation note, a Revit model and AutoCAD drawings.',
    role:
      'Designed all mechanical systems for a Riyadh office HQ, from HAP loads and SBC ventilation to sprinkler hydraulics, and issued the drawings, Revit model and calculation note through six client review rounds.',
    challenges: [
      'Riyadh summer design conditions of 44.8 °C, so every unit capacity had to be de-rated and checked at high ambient',
      'A large open hall with an oval ceiling where ducts, sprinklers and lighting compete for the same space',
      'Fitting new sprinkler and water services onto the existing building risers and fire pump',
    ],
    solutions: [
      'Two rooftop packaged units for the open hall and about 40 ducted split units for the rooms, all sized from the HAP model',
      'Outdoor air calculated room by room to SBC 601 and ASHRAE 62.1, with a dedicated fresh air unit and exhaust fans for wet areas',
      'Sprinkler system calculated in Elite Fire to NFPA 13, with the required flow and pressure stated for the existing fire pump',
    ],
    deliverables: [
      'HVAC, water supply, drainage, condensate and fire fighting drawings (AutoCAD and PDF)',
      'Coordinated Revit MEP model',
      'MEP calculation note: ventilation, duct sizing, ESP, cooling loads, water supply, drainage and sprinklers',
      'Carrier HAP and Elite Fire reports attached to the note',
    ],
    stats: [
      { value: '40', label: 'Ducted Split Units Sized' },
      { value: '2', label: 'Rooftop Packaged Units' },
      { value: '217', label: 'Sprinklers Modeled' },
      { value: '6', label: 'Client Review Rounds' },
    ],
    scope: [
      { icon: '', title: 'HVAC & Ventilation', description: 'HAP cooling loads, packaged and ducted split units, fresh air and exhaust, duct sizing and ESP.' },
      { icon: '', title: 'Water Supply & Drainage', description: 'Cold and hot water, tanks and booster pumps, sanitary drainage, vent and condensate.' },
      { icon: '', title: 'Fire Fighting', description: 'Sprinkler layout and hydraulic calculation, hose reels and fire pump requirement.' },
      { icon: '', title: 'Calculation Note', description: 'One note tying every drawing to SBC, ASHRAE and NFPA references.' },
    ],
    gallery: [
      { src: IMG('skh-office-hq-riyadh', 'hvac-duct-layout.webp'), caption: 'HVAC overall duct layout: supply, return, fresh air and exhaust', category: 'hvac', size: 'lg' },
      { src: IMG('skh-office-hq-riyadh', 'plumbing-3d.webp'), caption: 'Revit model: toilet, wudu and drainage piping in 3D', category: 'plumbing', size: 'lg' },
      { src: IMG('skh-office-hq-riyadh', 'sprinkler-layout.webp'), caption: 'Sprinkler layout across both halls', category: 'bim', size: 'md' },
      { src: IMG('skh-office-hq-riyadh', 'water-supply-layout.webp'), caption: 'Water supply layout', category: 'plumbing', size: 'md' },
    ],
  },
  // ════════════════════════════════════════════════
  {
    slug: 'abu-dhabi-private-palace-hvac',
    name: 'Private Palace, Abu Dhabi — HVAC Shop Drawings',
    shortName: 'Private Palace Abu Dhabi',
    category: 'residential',
    tags: ['HVAC Shop Drawings', 'AutoCAD', 'Fan Coil Units', 'Ductwork', 'Air Distribution'],
    cover: IMG('abu-dhabi-private-palace-hvac', 'first-floor-ac-layout.webp'),
    meta: { location: 'Abu Dhabi', country: 'UAE', year: '2026', status: 'in-progress', scale: '2 floors · A1 sheets · Rev 02' },
    overview:
      'A private palace on Abu Dhabi Island with bedroom suites, majlis and sitting halls, a gymnasium and a central double-height atrium with a spiral stair. The air-conditioning shop drawings cover the first and second floors, from the fan coil units to every supply and return grille, for the MEP contractor.',
    role:
      'Produced the air-conditioning shop drawings for the first and second floors of a private palace in Abu Dhabi, with each fan coil unit, its airflow and every supply and return grille tagged per room, through three revisions.',
    challenges: [
      'Large, high-end rooms where linear slot grilles had to follow the interior design and ceiling lines',
      'Ducts routed around a double-height atrium and a spiral stair with no ceiling void across the middle',
    ],
    solutions: [
      'Each fan coil unit given its own tag block with total airflow and the share sent to every room it serves',
      'Ducts run in a ring around the atrium so every room is fed from the perimeter ceilings',
    ],
    deliverables: [
      'First and second floor air-conditioning layouts at 1:100 on A1 sheets',
      'Fan coil unit and grille tag blocks with airflow in L/s per room',
      'Revisions 00 to 02 (October to November 2026)',
    ],
    stats: [
      { value: '2', label: 'Floors Detailed' },
      { value: 'R02', label: 'Revisions Issued' },
      { value: 'L/s', label: 'Airflow Tagged per Room' },
    ],
    scope: [
      { icon: '', title: 'Fan Coil Units', description: 'Ducted units placed and tagged room by room with design airflow.' },
      { icon: '', title: 'Air Distribution', description: 'Linear slot and square ceiling diffusers sized to the interior layout.' },
      { icon: '', title: 'Ductwork', description: 'Supply and return duct routed around the atrium and between the suites.' },
    ],
    gallery: [
      { src: IMG('abu-dhabi-private-palace-hvac', 'first-floor-ac-layout.webp'), caption: 'First floor air-conditioning layout', category: 'hvac', size: 'lg' },
      { src: IMG('abu-dhabi-private-palace-hvac', 'second-floor-ac-layout.webp'), caption: 'Second floor air-conditioning layout', category: 'hvac', size: 'lg' },
    ],
  },
  {
    slug: 'rsg-turtle-bay-school',
    name: 'RSG Turtle Bay School — LOD 500 As-Built MEP Models',
    shortName: 'RSG Turtle Bay School',
    category: 'education',
    tags: ['Revit MEP', 'Navisworks', 'LOD 500', 'As-Built', 'Autodesk Construction Cloud'],
    cover: IMG('rsg-turtle-bay-school', '01-mechanical-model-3d.webp'),
    featured: true,
    latest: true,
    meta: {
      location: 'Saudi Arabia',
      country: 'Saudi Arabia',
      year: '2026',
      status: 'completed',
      scale: '588 MEP sheets · LOD 500 as-built',
    },
    overview:
      'An as-built package for a school campus in Saudi Arabia. The mechanical and electrical Revit models were brought to LOD 500 so they match the approved as-built drawings, then issued as the record model set for the facility, covering HVAC, chilled water, water supply, drainage and fire protection.',
    role:
      'Led the team that revised the mechanical and electrical Revit models to the approved as-built drawings — relocated equipment to the approved positions, resolved clashes in Navisworks, filled asset-register data inside the models and issued the packages on Autodesk Construction Cloud.',
    challenges: [
      'Bringing a large campus MEP model in line with the approved as-built drawings, sheet by sheet',
      'Relocating equipment to approved positions without breaking the connected duct and pipe networks',
      'Keeping 588 sheets consistent with the model while several people edited it',
    ],
    solutions: [
      'Split the campus into coordination zones and checked each zone against its as-built sheets',
      'Ran Navisworks clash passes after each relocation round before re-issuing',
      'Filled asset-register parameters inside the models so the handover data travels with them',
    ],
    deliverables: [
      'LOD 500 mechanical and electrical Revit models',
      '588 revised MEP sheets',
      'RVT, NWC, IFC and DWFX packages issued on Autodesk Construction Cloud',
      'Asset-register data embedded in the models',
    ],
    stats: [
      { value: '588', label: 'MEP Sheets Revised' },
      { value: 'LOD 500', label: 'As-Built Model Level' },
      { value: '5', label: 'Systems: HVAC, CHW, Water, Drainage, Fire' },
      { value: 'ACC', label: 'Issued on Autodesk Construction Cloud' },
    ],
    scope: [
      { icon: '🏫', title: 'As-Built Modeling', description: 'Mechanical and electrical models revised to the approved as-built drawings.' },
      { icon: '🔍', title: 'Clash Resolution', description: 'Navisworks clash detection after equipment relocation, zone by zone.' },
      { icon: '🗂️', title: 'Asset Data', description: 'Asset-register parameters filled inside the Revit models for handover.' },
      { icon: '📦', title: 'Multi-Format Issue', description: 'RVT, NWC, IFC and DWFX packages published on Autodesk Construction Cloud.' },
    ],
    gallery: [
      { src: IMG('rsg-turtle-bay-school', '01-mechanical-model-3d.webp'), caption: 'Mechanical model — HVAC, chilled water, water supply, drainage and fire protection', category: 'bim', size: 'lg' },
      { src: IMG('rsg-turtle-bay-school', '02-coordination-zone-a.webp'), caption: 'Coordination zone A', category: 'bim', size: 'md' },
      { src: IMG('rsg-turtle-bay-school', '06-coordination-zone-b.webp'), caption: 'Coordination zone B', category: 'bim', size: 'md' },
      { src: IMG('rsg-turtle-bay-school', '07-coordination-zone-c.webp'), caption: 'Coordination zone C', category: 'bim', size: 'md' },
      { src: IMG('rsg-turtle-bay-school', '03-navisworks-clash-1.webp'), caption: 'Navisworks clash review', category: 'bim', size: 'sm' },
      { src: IMG('rsg-turtle-bay-school', '04-navisworks-clash-2.webp'), caption: 'Navisworks clash review', category: 'bim', size: 'sm' },
      { src: IMG('rsg-turtle-bay-school', '05-navisworks-clash-3.webp'), caption: 'Navisworks clash review', category: 'bim', size: 'sm' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'kaitech-fire-pump-training',
    tier: 'training',
    name: 'KAITECH Academy — Fire Pump Room BIM Training',
    shortName: 'KAITECH BIM Training',
    category: 'training',
    tags: ['Revit MEP', 'Fire Fighting', 'Pump Room', 'Water Tank', 'Training'],
    cover: IMG('kaitech-fire-pump-training', 'cover.jpg'),
    featured: false,
    meta: {
      client: 'Training Project',
      contractor: 'KAITECH Academy',
      location: 'Cairo',
      country: 'Egypt',
      year: '2024',
      status: 'completed',
      scale: 'Training Model · Fire Pump Room & Tank',
    },
    overview:
      'A Revit MEP training exercise completed during KAITECH Academy, focused on fire-fighting pump room modeling, valve arrangement, piping connections, and water tank coordination. This item is clearly labeled as training work and is separated from professional project case studies.',
    role:
      'Developed the Revit MEP model for the pump room and tank arrangement as part of BIM training, focusing on equipment placement, piping layout, and coordination-ready visual presentation.',
    challenges: [
      'Understanding the spatial relationship between pumps, valves, headers, and water tanks inside a compact service room',
      'Modeling fire-fighting piping and equipment in a readable way for coordination review',
      'Practicing 3D views, sections, and isometric presentation for mechanical rooms',
    ],
    solutions: [
      'Modeled the fire pump room components in Revit MEP with clear equipment and pipe routing hierarchy',
      'Generated isometric, top-view, and section views to communicate the arrangement clearly',
      'Used the exercise to strengthen mechanical-room coordination and Revit presentation workflows',
    ],
    deliverables: [
      'Revit MEP fire pump room training model',
      'Water tank and pump station 3D views',
      'Isometric and section views for presentation',
      'Training visuals for BIM portfolio reference',
    ],
    stats: [
      { value: 'BIM', label: 'Training Focus' },
      { value: 'Revit', label: 'Modeling Tool' },
      { value: 'Fire', label: 'System Type' },
    ],
    scope: [
      { icon: '🚒', title: 'Fire Pump Room Modeling', description: 'Training model for pump arrangement, headers, valves, and mechanical-room layout.' },
      { icon: '💧', title: 'Water Tank Coordination', description: '3D practice for tank positioning and piping interfaces.' },
      { icon: '🏗️', title: 'Revit MEP Practice', description: 'Isometric, top-view, and section outputs for BIM presentation.' },
    ],
    gallery: [
      { src: IMG('kaitech-fire-pump-training', 'cover.jpg'),        caption: 'KAITECH Training — Fire pump room and water tank overview', category: 'bim', size: 'lg' },
      { src: IMG('kaitech-fire-pump-training', 'bim-interior.jpg'), caption: 'KAITECH Training — Pump room interior model', category: 'bim', size: 'md' },
      { src: IMG('kaitech-fire-pump-training', 'bim-isometric.jpg'), caption: 'KAITECH Training — Pump station isometric view', category: 'bim', size: 'md' },
      { src: IMG('kaitech-fire-pump-training', 'bim-top-view.jpg'), caption: 'KAITECH Training — Water tank and pump room top view', category: 'bim', size: 'md' },
      { src: IMG('kaitech-fire-pump-training', 'bim-section.jpg'),  caption: 'KAITECH Training — Fire pump room section', category: 'bim', size: 'md' },
      { src: IMG('kaitech-fire-pump-training', 'bim-detail.jpg'),   caption: 'KAITECH Training — Equipment and valve arrangement', category: 'bim', size: 'md' },
      { src: IMG('kaitech-fire-pump-training', 'bim-closeup.jpg'),  caption: 'KAITECH Training — Pipe and valve close-up', category: 'bim', size: 'md' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'sana-business-park',
    name: 'SANA Business Park — Prince Ahmed Bin Fahd Bin Salman Business Development Center',
    shortName: 'SANA Business Park',
    category: 'commercial',
    tags: ['AutoCAD', 'Revit MEP', 'IFC Stage', 'Plumbing', 'HVAC'],
    cover: IMG('sana-business-park', 'hvac-3d-view.webp'),
    featured: true,
    meta: {
      client: 'Al Ahsa Chamber',
      contractor: 'Naba Contracting',
      consultant: 'Zumar Five Partnership',
      location: 'Al-Ahsa',
      country: 'Saudi Arabia',
      year: '2026',
      status: 'in-progress',
      scale: 'IFC Stage · 1:150',
    },
    overview:
      'A major Saudi business development center requiring complete plumbing shop drawings at IFC (Issued for Construction) stage. Scope covered potable water supply, hot water systems, valve room design, and full toilet plumbing detailing — engineered to Saudi building code with PPR and HDPE piping systems.',
    role:
      'Produced complete plumbing shop drawing package: ground floor water supply layout, valve room sections, toilet plumbing details, and service corridor routing — all issued for construction approval. Later modeled the HVAC in Revit and issued an 11-sheet A0 HVAC set: legend and notes, zoning plans, ground to roof floor plans, equipment schedules, details and a 3D view.',
    challenges: [
      'Coordinating potable cold/hot water supply (PPR PN16) with underground HDPE PE100 mains at the building entry points',
      'Valve room space was tightly constrained, requiring careful 3D layout of gate valves, check valves, water meters, and strainers',
      'Tenant retail units needed tie-in points without dictating their internal plumbing — requiring clear scope boundaries on the drawings',
    ],
    solutions: [
      'Designed valve rooms with floor-mounted and wall-mounted support details for serviceability',
      'Used standardized tie-in connections with valved caps for each retail unit, clearly separating contractor scope from tenant scope',
      'Cross-referenced architectural approvals for fixture unit counts before finalizing pipe sizing',
    ],
    deliverables: [
      'Ground Floor Water Supply Layout (1:150)',
      'Valve Room Sections A-A & B-B with support details',
      'Toilet Plumbing Sections and EWH (Electric Water Heater) connection details',
      'Service Corridor routing drawing',
      'HVAC Revit drawing set: 11 A0 sheets from legend and zoning to schedules, details and 3D view',
    ],
    stats: [
      { value: '110mm', label: 'HDPE Main Diameter' },
      { value: 'PN16',  label: 'PPR Pressure Rating' },
      { value: 'IFC',   label: 'Drawing Stage' },
      { value: '1:150', label: 'Drawing Scale' },
    ],
    scope: [
      { icon: '💧', title: 'Potable Water Supply', description: 'Cold and hot water layout using PPR PN16 indoors, HDPE PE100 PN16 underground.' },
      { icon: '🔧', title: 'Valve Room Design', description: 'Gate valves, check valves, strainers, water meters with full support detailing.' },
      { icon: '🚻', title: 'Toilet Plumbing', description: 'Fixture connections, EWH details, and riser routing for all toilet groups.' },
      { icon: '📄', title: 'IFC Documentation', description: 'Issued-for-construction drawing package per Saudi building standards.' },
      { icon: '❄️', title: 'HVAC Revit Set', description: 'Model-driven HVAC plans for every floor, zoning, equipment schedules and details on 11 A0 sheets.' },
    ],
    gallery: [
      { src: IMG('sana-business-park', 'hvac-3d-view.webp'),       caption: 'HVAC Revit model — overall 3D view', category: 'bim', size: 'lg' },
      { src: IMG('sana-business-park', 'hvac-ground-floor.webp'),  caption: 'Ground Floor HVAC Plan · 1:100', category: 'hvac', size: 'lg' },
      { src: IMG('sana-business-park', 'water-supply-layout.jpg'),  caption: 'Ground Floor Water Supply Layout · 1:150', category: 'plumbing', size: 'lg' },
      { src: IMG('sana-business-park', 'valve-room-sections.jpg'),  caption: 'Valve Room Sections A-A & B-B', category: 'plumbing', size: 'md' },
      { src: IMG('sana-business-park', 'toilet-sections.jpg'),      caption: 'Toilet Sections & EWH Details', category: 'plumbing', size: 'md' },
      { src: IMG('sana-business-park', 'service-corridor.jpg'),     caption: 'Service Corridor Routing', category: 'plumbing', size: 'md' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'helio-square',
    name: 'Helio Square',
    shortName: 'Helio Square',
    category: 'commercial',
    tags: ['Daikin VRV', 'AutoCAD', 'Multi-Building', 'Retail & Office'],
    cover: IMG('helio-square', 'cover.jpg'),
    featured: true,
    coverPlate: { width: 268, height: 188 },
    meta: {
      contractor: 'REDCON Construction',
      consultant: 'ACE Consulting Engineers (Moharram Bakhoum)',
      location: 'Cairo',
      country: 'Egypt',
      year: '2025',
      status: 'completed',
      scale: '5 Buildings · 1:50 @ A0',
    },
    overview:
      'A mixed retail and office development spanning five separate buildings, each requiring complete VRV piping design from ground floor to roof. The scope covered full Daikin VRV system layout — indoor unit selection, refrigerant piping, and outdoor unit placement across every level of every building.',
    role:
      'Designed and documented complete VRV piping systems for Buildings B03, B04, B05, B13, and B14 — covering retail units, F&B spaces, admin offices, and rooftop outdoor unit yards.',
    challenges: [
      'Five buildings with different floor layouts required independent VRV system zoning while keeping documentation consistent',
      'Mixed-use spaces (retail, F&B, admin offices) have different load profiles on the same VRV branch',
      'Roof-level outdoor unit placement needed careful coordination to avoid pipe run lengths exceeding manufacturer limits',
    ],
    solutions: [
      'Standardized a drawing template across all 5 buildings for consistent legend, scale, and documentation',
      'Grouped indoor units by zone (retail/office/F&B) onto dedicated VRV branches sized to combined load',
      'Mapped vertical riser routes early to minimize horizontal refrigerant pipe runs on the roof',
    ],
    deliverables: [
      '19 VRV piping drawings across 5 buildings (B03, B04, B05, B13, B14)',
      'Ground through roof-level floor plans per building',
      'Indoor and outdoor unit schedules with capacity (kW) and CFM data',
      'Refrigerant pipe routing diagrams with elevation references',
    ],
    stats: [
      { value: '5',  label: 'Buildings Coordinated' },
      { value: '19', label: 'Drawings Delivered' },
      { value: 'VRV', label: 'Daikin System Type' },
      { value: '1:50', label: 'Drawing Scale @ A0' },
    ],
    scope: [
      { icon: '🏢', title: 'Multi-Building Coordination', description: 'Independent VRV systems across 5 buildings with consistent documentation standards.' },
      { icon: '❄️', title: 'VRV Piping Design', description: 'Full refrigerant pipe routing — vapor and liquid lines, Y-joints, elevation tracking.' },
      { icon: '🛍️', title: 'Mixed-Use Load Zoning', description: 'Retail, F&B, and office spaces zoned onto appropriately sized VRV branches.' },
      { icon: '📐', title: 'Roof-Level Layout', description: 'Outdoor unit placement and routing minimizing pipe run lengths.' },
    ],
    gallery: [
      { src: IMG('helio-square', 'b05-ground.jpg'),  caption: 'Building B05 — Ground Floor VRV Piping', category: 'vrv', size: 'lg' },
      { src: IMG('helio-square', 'b05-first.jpg'),    caption: 'Building B05 — First Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b05-second.jpg'),   caption: 'Building B05 — Second Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b05-fourth.jpg'),   caption: 'Building B05 — Fourth Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b03-ground.jpg'),   caption: 'Building B03 — Ground Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b03-first.jpg'),    caption: 'Building B03 — First Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b03-fourth.jpg'),   caption: 'Building B03 — Fourth Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b04-ground.jpg'),   caption: 'Building B04 — Ground Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b04-first.jpg'),    caption: 'Building B04 — First Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b04-second.jpg'),   caption: 'Building B04 — Second Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b04-roof.jpg'),     caption: 'Building B04 — Roof Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b13-ground.jpg'),   caption: 'Building B13 — Ground Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b13-first.jpg'),    caption: 'Building B13 — First Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b13-second.jpg'),   caption: 'Building B13 — Second Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b13-roof.jpg'),     caption: 'Building B13 — Roof VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b14-ground.jpg'),   caption: 'Building B14 — Ground Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b14-first.jpg'),    caption: 'Building B14 — First Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b14-fifth.jpg'),    caption: 'Building B14 — Fifth Floor VRV Piping', category: 'vrv', size: 'md' },
      { src: IMG('helio-square', 'b14-roof.jpg'),     caption: 'Building B14 — Roof VRV Piping', category: 'vrv', size: 'md' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'technology-university',
    name: 'Saxony Egypt University (SEU) — Technology University',
    shortName: 'Technology University',
    category: 'education',
    tags: ['Daikin VRF', 'Zero-Clash', 'Full BIM', 'Multi-Building'],
    cover: IMG('technology-university', 'cover-1.jpg'),
    featured: true,
    coverPlate: { width: 299, height: 168 },
    meta: {
      contractor: 'Progress Engineering Co.',
      location: 'Cairo',
      country: 'Egypt',
      year: '2024',
      status: 'completed',
      scale: '1:100 @ A3 · Multi-Building Campus',
    },
    overview:
      'A multi-building university campus including a dedicated Health Care building and a Mechanical Engineering building, each requiring full HVAC and ventilation design using Daikin VRF systems. Delivered a fully coordinated, zero-clash BIM model across faculties covering classrooms, labs, clinics, and workshops.',
    role:
      'Designed and documented complete HVAC and ventilation systems for both the Health Care building and Mechanical building — covering basement through upper floors, including specialized lab and clinic ventilation requirements.',
    challenges: [
      'Health Care building required separate ventilation paths for clinics, dental labs, and general teaching labs with different air-change requirements',
      'Mechanical building workshops (engines, hydraulics, e-mobility labs) needed higher exhaust capacity than typical classrooms',
      'Coordinating VRF indoor units (cassette and ducted types) across dense lab layouts without clashing with structural elements',
    ],
    solutions: [
      'Separated ventilation systems by space type — labs, clinics, and classrooms each got dedicated duct runs sized to their specific air-change needs',
      'Used a mix of ducted concealed units and cassette units depending on ceiling space and visual requirements per room type',
      'Coordinated VRF refrigerant piping routes through dedicated risers to keep mechanical room congestion low',
    ],
    deliverables: [
      'HVAC design and fit-up drawings — Ground, First, and Second floors (Health Care building)',
      'Mechanical building HVAC + ventilation drawings — Basement, Ground, First, Second floors',
      'Indoor unit schedules (FXSQ Daikin series) with capacity per zone',
      'Ventilation-specific drawings separate from main HVAC for code compliance',
    ],
    stats: [
      { value: '2',   label: 'Buildings Coordinated' },
      { value: '11+', label: 'Drawings Delivered' },
      { value: '0',   label: 'Unresolved Clashes' },
      { value: 'VRF', label: 'Daikin System Type' },
    ],
    scope: [
      { icon: '🏥', title: 'Health Care Building HVAC', description: 'Clinics, dental labs, general labs — each zoned to specific ventilation requirements.' },
      { icon: '⚙️', title: 'Mechanical Building HVAC', description: 'Workshops, engine labs, e-mobility labs with elevated exhaust capacity.' },
      { icon: '🔍', title: 'Zero-Clash Coordination', description: 'Full BIM coordination delivered without unresolved clashes across faculties.' },
      { icon: '💨', title: 'Dedicated Ventilation Drawings', description: 'Separate ventilation documentation for code compliance on lab spaces.' },
    ],
    gallery: [
      { src: IMG('technology-university', 'cover-1.jpg'),          caption: 'Saxony Egypt University — Campus Entrance', category: 'render', size: 'lg' },
      { src: IMG('technology-university', 'cover-2.jpg'),          caption: 'Saxony Egypt University — Building Facade', category: 'render', size: 'md' },
      { src: IMG('technology-university', 'cover-3.jpg'),          caption: 'Saxony Egypt University — Courtyard', category: 'render', size: 'md' },
      { src: IMG('technology-university', 'health-ground.jpg'),    caption: 'Health Care Building — Ground Floor HVAC', category: 'hvac', size: 'lg' },
      { src: IMG('technology-university', 'health-first.jpg'),     caption: 'Health Care Building — First Floor HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'health-second.jpg'),    caption: 'Health Care Building — Second Floor HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-basement.jpg'),    caption: 'Mechanical Building — Basement HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-basement-vent.jpg'), caption: 'Mechanical Building — Basement Ventilation', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-ground.jpg'),      caption: 'Mechanical Building — Ground Floor HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-ground-vent.jpg'), caption: 'Mechanical Building — Ground Floor Ventilation', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-first.jpg'),       caption: 'Mechanical Building — First Floor HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-first-vent.jpg'),  caption: 'Mechanical Building — First Floor Ventilation', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-second.jpg'),      caption: 'Mechanical Building — Second Floor HVAC', category: 'hvac', size: 'md' },
      { src: IMG('technology-university', 'mech-second-vent.jpg'), caption: 'Mechanical Building — Second Floor Ventilation', category: 'hvac', size: 'md' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'tmg-sales-center',
    name: 'Talaat Moustafa Group — Sales Center',
    shortName: 'TMG Sales Center',
    category: 'commercial',
    tags: ['HVAC Design', 'Daikin VRV', 'Sales Pavilion'],
    cover: IMG('tmg-sales-center', 'cover.jpg'),
    meta: {
      client: 'Talaat Moustafa Group',
      contractor: 'Modern Construction of Building Systems (MCBS)',
      location: 'North Coast',
      country: 'Egypt',
      year: '2024',
      status: 'completed',
      scale: '1:250 Master Plan',
    },
    overview:
      'A premium sales center pavilion for Talaat Moustafa Group\'s North Coast development, featuring a cinema room, interactive presentation screens, maquette display hall, and full hospitality areas. HVAC system designed to support varied space types — from AV-sensitive presentation rooms to high-occupancy cafeteria areas.',
    role:
      'Designed the master plan HVAC system layout — VRV unit sizing and zoning across the sales center\'s cinema, maquette hall, interactive screen rooms, admin offices, and staff cafeteria.',
    challenges: [
      'The AV/cinema rooms required low-noise climate control that wouldn\'t interfere with presentation audio',
      'Mixed occupancy patterns — quiet 1-on-1 sales rooms next to high-traffic interactive display areas',
      'Tentative architectural design meant the HVAC layout had to remain flexible for late-stage layout changes',
    ],
    solutions: [
      'Specified VRV indoor units for AV rooms with attention to sound-rated ductwork',
      'Zoned the maquette hall and interactive screens room independently from staff/admin areas for individualized control',
      'Used a master-plan-level VRV layout that could absorb interior layout changes without re-engineering the whole system',
    ],
    deliverables: [
      'HVAC System Master Plan (1:250) — Tentative Design Proposal',
      'VRV zoning for cinema, maquette hall, interactive screens, admin offices, and cafeteria',
      'Coordination with received architectural drawings (April 2024 issue)',
    ],
    stats: [
      { value: '1:250', label: 'Master Plan Scale' },
      { value: 'VRV',   label: 'Daikin System Type' },
      { value: '6+',    label: 'Distinct Space Zones' },
    ],
    scope: [
      { icon: '🎬', title: 'Cinema & AV Rooms', description: 'Low-noise VRV climate control for presentation spaces.' },
      { icon: '🏛️', title: 'Maquette & Display Halls', description: 'Independent zoning for the model display and interactive screen rooms.' },
      { icon: '☕', title: 'Staff & Hospitality Areas', description: 'Cafeteria, admin offices, and prayer rooms zoned for comfort and efficiency.' },
    ],
    gallery: [
      { src: IMG('tmg-sales-center', 'cover.jpg'),              caption: 'TMG Sales Center — Aerial Site View, North Coast', category: 'render', size: 'lg' },
      { src: IMG('tmg-sales-center', 'hvac-master-plan.jpg'),   caption: 'HVAC System Master Plan · 1:250', category: 'hvac', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'r5-new-capital',
    name: 'R5 — New Administrative Capital',
    shortName: 'R5 New Capital',
    category: 'residential',
    tags: ['Daikin VRV', 'Luxury Residential', 'Classical Architecture'],
    cover: IMG('r5-new-capital', 'cover.jpg'),
    meta: {
      location: 'New Administrative Capital',
      country: 'Egypt',
      year: '2024',
      status: 'completed',
    },
    overview:
      'A luxury residential development in Egypt\'s New Administrative Capital, featuring classical-revival architecture with domed towers. VRV system designed per-apartment with individually zoned indoor units to give each residence independent climate control.',
    role:
      'Designed complete VRV piping for residential units — sizing individual Daikin FXAQ indoor units per room and routing refrigerant piping through shared risers serving multiple apartments.',
    challenges: [
      'Each apartment needed independently controllable VRV branches despite sharing common outdoor unit risers',
      'The building\'s classical facade and complex floor plan (curved sections) made pipe routing geometry more complex than a standard residential grid',
    ],
    solutions: [
      'Grouped apartments by riser zone so refrigerant lines could be sized efficiently without oversizing for the whole floor',
      'Mapped pipe routes following corridor and shaft locations to keep runs within manufacturer length limits',
    ],
    deliverables: [
      'VRV piping diagrams with full BTU/HR capacity schedules per unit',
      'Complete floor plan with room-by-room indoor unit placement and piping routes',
    ],
    stats: [
      { value: 'FXAQ', label: 'Daikin Indoor Unit Series' },
      { value: 'VRV',  label: 'System Type' },
    ],
    scope: [
      { icon: '🏠', title: 'Per-Apartment Zoning', description: 'Individually controllable VRV branches for each residential unit.' },
      { icon: '🔧', title: 'Riser-Based Routing', description: 'Refrigerant piping grouped by shared risers serving multiple units efficiently.' },
    ],
    gallery: [
      { src: IMG('r5-new-capital', 'cover.jpg'),             caption: 'R5 New Administrative Capital — Tower Facade', category: 'render', size: 'lg' },
      { src: IMG('r5-new-capital', 'vrv-piping-1.jpg'),      caption: 'VRV Piping Diagram — Zone Layout', category: 'vrv', size: 'md' },
      { src: IMG('r5-new-capital', 'vrv-floor-plan.jpg'),    caption: 'Floor Plan — Room-by-Room VRV Routing', category: 'vrv', size: 'md' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'midlane',
    name: 'Midlane by Urbnlanes',
    shortName: 'Midlane',
    category: 'mixed-use',
    tags: ['Daikin VRV', 'Mixed-Use', 'Retail & Office'],
    cover: IMG('midlane', 'cover.jpg'),
    featured: true,
    meta: {
      developer: 'Emeel Abdalla Investments',
      consultant: 'HTCO (Dr. Mohamed Asran)',
      contractor: 'Progress Engineering Co.',
      location: 'Cairo',
      country: 'Egypt',
      year: '2026',
      status: 'in-progress',
      scale: '1:100 @ A1',
    },
    overview:
      'A premium mixed-use development by Urbnlanes combining retail, F&B, and office space across a striking modern facade. Full VRV system designed from basement through upper roof, with high-capacity outdoor units (RXYTQ20U) serving densely packed retail and office zones.',
    role:
      'Designed the complete VRV system from ground floor retail through to the upper roof outdoor unit yard — including riser planning, system zoning by floor and tenant type, and full refrigerant piping documentation.',
    challenges: [
      'Ground floor retail units with varied shop sizes needed flexible VRV zoning that wouldn\'t lock tenants into fixed capacities',
      'Upper roof outdoor unit yard required careful layout for 111 RXYTQ20U units without exceeding structural roof loading zones',
      'Office floors (1st–4th) needed consistent system numbering across a complex multi-wing floor plan',
    ],
    solutions: [
      'Used modular VRV branch sizing per retail bay so tenant fit-out changes wouldn\'t require system redesign',
      'Grouped outdoor units into clusters by riser proximity to minimize roof-level pipe runs',
      'Established a clear system naming convention (SYS-M1-[FLOOR]-[ZONE]) for traceability across all drawings',
    ],
    deliverables: [
      'Ground Floor Plan — retail and F&B VRV layout',
      'Fourth Floor Plan — office VRV layout with admin zones',
      'Upper Roof Floor Plan — full outdoor unit yard layout with system labeling',
    ],
    stats: [
      { value: '111',     label: 'Outdoor Units on the Upper Roof (RXYTQ20U)' },
      { value: '64',      label: 'VRV Systems' },
      { value: '1:100',   label: 'Drawing Scale @ A1' },
    ],
    scope: [
      { icon: '🛍️', title: 'Retail & F&B Zoning', description: 'Modular VRV branches per retail bay for flexible tenant fit-out.' },
      { icon: '🏢', title: 'Office Floor Systems', description: 'Consistent VRV system numbering across multi-wing office floors.' },
      { icon: '🔼', title: 'Roof Outdoor Unit Yard', description: '111 outdoor units clustered by riser proximity for efficient piping.' },
    ],
    gallery: [
      { src: IMG('midlane', 'cover.jpg'),         caption: 'Midlane by Urbnlanes — Night Facade', category: 'render', size: 'lg' },
      { src: IMG('midlane', 'render-2.jpg'),      caption: 'Midlane — Retail & F&B Frontage', category: 'render', size: 'lg' },
      { src: IMG('midlane', 'render-3.jpg'),      caption: 'Midlane — Street View, Emeel Abdalla Investments', category: 'render', size: 'md' },
      { src: IMG('midlane', 'render-4.jpg'),      caption: 'Midlane — Full Complex View', category: 'render', size: 'md' },
      { src: IMG('midlane', 'vrv-ground.jpg'),    caption: 'Ground Floor Plan — VRV System', category: 'vrv', size: 'md' },
      { src: IMG('midlane', 'vrv-4th-floor.jpg'), caption: 'Fourth Floor Plan — VRV System', category: 'vrv', size: 'md' },
      { src: IMG('midlane', 'vrv-roof.jpg'),      caption: 'Upper Roof Floor Plan — Outdoor Unit Yard', category: 'vrv', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: '5th-square-lake',
    name: '5th Square — Lake Residence',
    shortName: '5th Square Lake Residence',
    category: 'residential',
    tags: ['Luxury Residential', 'HAP', 'Daikin VRV', 'BOQ'],
    cover: IMG('5th-square-lake', 'cover.jpg'),
    meta: {
      developer: 'Al Marasem',
      location: 'New Cairo',
      country: 'Egypt',
      year: '2024',
      status: 'completed',
    },
    overview:
      'A landmark curved-architecture residential development in New Cairo featuring resort-style amenities — rooftop sports court, lakeside pool deck, and a central courtyard with a connecting sky bridge. Complete HVAC solution covering load calculations, Daikin VRV selection, and shop drawing documentation.',
    role:
      'Performed HAP load calculations across the residential units and amenity spaces, selected and sized Daikin VRV systems via manufacturer selection software, and produced the full shop drawing and BOQ package.',
    challenges: [
      'Curved building geometry made standard VRV branch routing less straightforward than rectilinear floor plans',
      'Amenity spaces (pool deck, sports court support areas) needed different load profiles from residential units on the same building',
    ],
    solutions: [
      'Adapted refrigerant piping routes to follow the building\'s curved corridors rather than forcing straight-line assumptions',
      'Separated amenity-area HVAC zoning from residential zoning to avoid oversizing either system',
    ],
    deliverables: [
      'HAP load calculation reports',
      'Daikin VRV selection and system documentation',
      'Full shop drawing package and Bill of Quantities (BOQ)',
    ],
    stats: [
      { value: 'HAP',  label: 'Load Calculation Method' },
      { value: 'VRV',  label: 'Daikin System Type' },
      { value: 'BOQ',  label: 'Full Documentation Delivered' },
    ],
    scope: [
      { icon: '🧮', title: 'Load Calculations', description: 'HAP-based load estimation across residential and amenity spaces.' },
      { icon: '❄️', title: 'VRV System Selection', description: 'Daikin VRV sizing adapted to the building\'s curved architecture.' },
      { icon: '📋', title: 'Shop Drawings & BOQ', description: 'Full documentation package ready for contractor pricing and execution.' },
    ],
    gallery: [
      { src: IMG('5th-square-lake', 'cover.jpg'),            caption: '5th Square Lake Residence — Aerial View, Pool & Sports Court', category: 'render', size: 'lg' },
      { src: IMG('5th-square-lake', 'aerial-2.jpg'),         caption: '5th Square Lake Residence — Curved Facade Aerial', category: 'render', size: 'lg' },
      { src: IMG('5th-square-lake', 'pool-interior.jpg'),    caption: '5th Square Lake Residence — Central Courtyard Pool', category: 'render', size: 'md' },
      { src: IMG('5th-square-lake', 'courtyard.jpg'),        caption: '5th Square Lake Residence — Sky Bridge Courtyard', category: 'render', size: 'md' },
    ],
  },


  // ════════════════════════════════════════════════
  // Freelance work for a US architecture practice (client names withheld)
  {
    slug: 'florida-residence-manual-jd',
    tier: 'remote',
    name: 'Two-Storey Residence, Florida — Manual J, S & D',
    shortName: 'Florida Residence Manual J/D',
    category: 'residential',
    tags: ['ACCA Manual J', 'ACCA Manual D', 'Manual S', 'CoolCalc', 'Duct Design', 'Remote Delivery'],
    cover: IMG('florida-residence-manual-jd', 'level-2-supply-plan.webp'),
    meta: { location: 'Florida', country: 'USA', year: '2026', status: 'completed', scale: '20 rooms · 4-ton + 2-ton systems' },
    overview:
      'A two-storey house on the Florida Gulf coast with a right wing over two floors and a single-storey left wing. The owner needed room-by-room loads, a check of the installed equipment and a duct design that installers could build, in a hot and humid climate.',
    role:
      'Ran the ACCA Manual J loads for all 20 rooms, checked the equipment to Manual S and designed the ducts to Manual D. Delivered a single 4-ton design study and Manual D checks of the two installed systems, for a US homeowner, remotely.',
    challenges: [
      'An existing 4-ton variable-speed unit that sat right at the Manual S 130% oversizing limit',
      'Humid coastal climate where moisture removal matters as much as sensible cooling',
      'Two installed systems (4-ton right wing, 2-ton left wing) with existing duct board trunks and flex branches to verify',
    ],
    solutions: [
      'Whole-house Manual J of 36,435 BTU/h cooling and 33,404 BTU/h heating, matched to the approved first-stage calculation',
      'Airflow set at 350 cfm per ton for better dehumidification, with the furnace temperature rise checked on low and high fire',
      'Manual D friction rate kept inside the 0.06 to 0.18 range on the longest run, with sized transfer paths for every room without a return',
    ],
    deliverables: [
      'ACCA Manual J load report, room by room',
      'Manual S equipment check (cooling, heating and airflow)',
      'Manual D duct design report with installer drawings for each floor',
      'Manual D checks of the installed 4-ton and 2-ton systems',
    ],
    stats: [
      { value: '20', label: 'Rooms in Manual J' },
      { value: '36,435', label: 'BTU/h Cooling Load' },
      { value: '1,400', label: 'CFM Design Airflow' },
    ],
    scope: [
      { icon: '', title: 'Manual J Loads', description: 'Room-by-room cooling and heating loads in CoolCalc.' },
      { icon: '', title: 'Manual S Check', description: 'Installed equipment checked against the load and the oversizing limit.' },
      { icon: '', title: 'Manual D Ducts', description: 'Trunk and branch sizes, registers, returns and transfer air.' },
    ],
    gallery: [
      { src: IMG('florida-residence-manual-jd', 'level-2-supply-plan.webp'), caption: 'Manual D supply duct plan, second floor', category: 'hvac', size: 'lg' },
      { src: IMG('florida-residence-manual-jd', 'level-1-duct-plan.webp'), caption: 'Manual D supply and return plan, first floor', category: 'hvac', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'restaurant-studio-fitout-hvac',
    tier: 'remote',
    name: 'Restaurant & Pilates Studio Fit-Out — HVAC Design',
    shortName: 'Restaurant & Studio Fit-Out',
    category: 'commercial',
    tags: ['AutoCAD', 'Rooftop Units', 'Kitchen Ventilation', 'US Codes', 'Remote Delivery'],
    cover: IMG('restaurant-studio-fitout-hvac', 'hvac-plan.webp'),
    meta: { location: 'Florida', country: 'USA', year: '2026', status: 'completed', scale: '4 sheets · Revision 2' },
    overview:
      'Tenant fit-out for a restaurant and a pilates studio sharing one building. Four rooftop units serve the dining, kitchen and studio zones, with a Type I hood, grease exhaust and roof make-up air for the kitchen.',
    role:
      'Designed rooftop-unit HVAC, kitchen hood exhaust and make-up air for a restaurant and studio fit-out. Worked remotely for a US architect: zoning, duct sizing with airflow on every outlet, toilet exhaust, schedules and details, through two revision rounds.',
    challenges: [
      'Balancing kitchen exhaust against make-up air while keeping the dining area under positive pressure',
      'Running supply and return mains along a long open plan with a fixed ceiling',
    ],
    solutions: [
      'Separate rooftop units per zone, with a dedicated make-up air unit tied to the hood',
      'Every branch and outlet sized and tagged on the plan so the contractor can install without RFIs',
    ],
    deliverables: ['M-001 schedules and notes', 'M-101 HVAC floor plan', 'M-102 roof plan', 'M-501 details', 'DWG and PDF for each revision'],
    stats: [
      { value: '4', label: 'Rooftop Units Zoned' },
      { value: '4', label: 'Sheets Issued' },
      { value: 'R2', label: 'Revisions Delivered' },
    ],
    scope: [
      { icon: '🍳', title: 'Kitchen Ventilation', description: 'Type I hood, grease-duct exhaust fan and roof make-up air unit.' },
      { icon: '❄️', title: 'Rooftop Unit Zoning', description: 'Dining, kitchen and studio zones on separate rooftop units.' },
      { icon: '📐', title: 'Duct Design', description: 'Sized mains and branches with airflow tagged on every outlet.' },
    ],
    gallery: [
      { src: IMG('restaurant-studio-fitout-hvac', 'hvac-plan.webp'), caption: 'HVAC floor plan — dining, kitchen and studio zones', category: 'hvac', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'restaurant-hap-hvac',
    tier: 'remote',
    name: 'Restaurant — HAP Load Calculation & HVAC Design',
    shortName: 'Restaurant HVAC',
    category: 'commercial',
    tags: ['HAP', 'AutoCAD', 'Split Systems', 'US Codes', 'Remote Delivery'],
    cover: IMG('restaurant-hap-hvac', 'hvac-plan.webp'),
    meta: { location: 'Florida', country: 'USA', year: '2026', status: 'completed', scale: '2 sheets · HAP report' },
    overview:
      'HVAC design for a restaurant, from the HAP load model to issued drawings: two split air-handling systems for the dining and back-of-house areas, kitchen and toilet exhaust, and outside air.',
    role:
      'Built the HAP load model, sized the split systems, laid out supply, return and outside-air duct, and issued the HVAC schedules, notes and floor plan for a US architect.',
    challenges: ['Hot-humid design conditions with a high sensible load in the dining area'],
    solutions: ['Used the HAP zone and system sizing directly to select the units and size every duct run'],
    deliverables: ['HAP design load report', 'M-001 HVAC schedules and notes', 'M-101 HVAC plan — supply, return and outside air'],
    stats: [
      { value: '2', label: 'Split AHU Systems' },
      { value: '1,799', label: 'CFM Design Airflow, AHU-1' },
      { value: 'HAP', label: 'Hourly Load Analysis' },
    ],
    scope: [
      { icon: '🧮', title: 'HAP Load Calculation', description: 'Full-year hourly analysis for each zone and system.' },
      { icon: '📐', title: 'HVAC Plan', description: 'Duct layout, outlets, exhaust and equipment schedule.' },
    ],
    gallery: [
      { src: IMG('restaurant-hap-hvac', 'hvac-plan.webp'), caption: 'HVAC plan — supply, return and outside air', category: 'hvac', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'ac-renovation-redesign',
    tier: 'remote',
    name: 'Commercial Renovation — AC Redesign',
    shortName: 'AC Renovation',
    category: 'commercial',
    tags: ['AutoCAD', 'Renovation', 'Ductwork', 'Remote Delivery'],
    cover: IMG('ac-renovation-redesign', 'ac-plan-r5.webp'),
    meta: { location: 'Florida', country: 'USA', year: '2026', status: 'completed', scale: 'AC floor plan · 5 revisions' },
    overview:
      'Renovation of an existing air-conditioning system: existing units relocated, a new air handler added and the duct network redesigned for the new layout.',
    role:
      'Relocated the existing air handler and condensing units, added a second AHU and resized the supply and return duct. Revised the AC floor plan through five rounds of architect comments.',
    challenges: ['Working around existing equipment and ductwork that had to stay in place'],
    solutions: ['Existing, relocated and new work shown clearly on one plan, with each revision clouded'],
    deliverables: ['AC floor plan, revisions R1 to R5', 'DWG and PDF for each revision'],
    stats: [
      { value: 'R5', label: 'Revision Rounds Closed' },
      { value: '2', label: 'AHUs (1 Relocated, 1 New)' },
    ],
    scope: [
      { icon: '🔧', title: 'Existing-System Rework', description: 'Relocated air handler and condensing units plus a new AHU.' },
      { icon: '📐', title: 'Duct Redesign', description: 'Supply and return duct resized for the new layout.' },
    ],
    gallery: [
      { src: IMG('ac-renovation-redesign', 'ac-plan-r5.webp'), caption: 'AC floor plan — revision 5', category: 'hvac', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'dental-office-electrical',
    tier: 'remote',
    name: 'Dental Office Fit-Out — Electrical Plans',
    shortName: 'Dental Office Electrical',
    category: 'medical',
    tags: ['AutoCAD', 'Electrical', 'NEC 517', 'Remote Delivery'],
    cover: IMG('dental-office-electrical', 'electrical-plans.webp'),
    meta: { location: 'Florida', country: 'USA', year: '2026', status: 'completed', scale: '3 sheets · E1 to E3' },
    overview:
      'Electrical drawings for a dental office interior build-out, including the branch circuits that serve patient-care spaces.',
    role:
      'Prepared the power plan and electrical reflected ceiling plan and tagged every circuit to its panel, following NEC 517 for patient-care spaces.',
    challenges: ['Patient-care spaces need dedicated grounding and clearly labelled branch circuits'],
    solutions: ['Every device circuited and tagged on the plan, with general notes per NEC 517 and 250'],
    deliverables: ['E1 electrical notes', 'E2 power plan and electrical RCP with panel tags', 'E3 details'],
    stats: [
      { value: '3', label: 'Electrical Sheets' },
      { value: 'NEC 517', label: 'Patient-Care Compliance' },
    ],
    scope: [
      { icon: '⚡', title: 'Power & Lighting', description: 'Power plan, electrical reflected ceiling plan and panel circuit tags.' },
    ],
    gallery: [
      { src: IMG('dental-office-electrical', 'electrical-plans.webp'), caption: 'Power plan and electrical reflected ceiling plan', category: 'bim', size: 'lg' },
    ],
  },

  // ════════════════════════════════════════════════
  {
    slug: 'electrical-room-model-qto',
    tier: 'remote',
    name: 'Industrial Plant Electrical Room — MEP Model Fix & Quantity Take-Off',
    shortName: 'Electrical Room QTO',
    category: 'commercial',
    tags: ['Revit MEP', 'QTO', 'CO₂ Fire Suppression', 'BOQ Check', 'Excel'],
    cover: IMG('electrical-room-model-qto', 'fire-co2-3d.webp'),
    meta: { location: 'Badr City', country: 'Egypt', year: '2026', status: 'completed', scale: '3 discipline models · QTO Rev 00' },
    overview:
      'An electrical room in an industrial plant, with split-unit cooling, propeller-fan ventilation, roof drainage and a five-zone CO₂ fire-suppression system. The HVAC, plumbing and fire-fighting Revit models were fixed first, then quantities were taken straight from the corrected models and checked against the tender BOQ.',
    role:
      'Fixed the HVAC, plumbing and fire-fighting Revit models and produced a model-based quantity take-off checked line by line against the BOQ. Flagged every item where the model and the BOQ disagreed, with the reason in the remarks.',
    challenges: [
      'Quantities are only as reliable as the model they come from, and the received models had disconnected and mis-sized elements',
      'The tender BOQ and the drawings did not agree on several fans, louvers, nozzles and detectors',
    ],
    solutions: [
      'Repaired and checked each discipline model in 3D before scheduling any quantity',
      'Built a Summary vs BOQ sheet with a difference and remark for every line, plus per-zone breakdowns for the CO₂ system',
    ],
    deliverables: [
      'Fixed HVAC, plumbing and fire-fighting RVT models',
      'QTO workbook: summary vs BOQ, HVAC, plumbing and fire-fighting sheets',
      'QA 3D views per discipline',
    ],
    stats: [
      { value: '3', label: 'Discipline Models Fixed' },
      { value: '24', label: 'CO₂ Cylinders in 5 Zones' },
      { value: '139 m', label: 'CO₂ Piping Taken Off' },
      { value: 'BOQ', label: 'Every Line Checked' },
    ],
    scope: [
      { icon: '🧯', title: 'CO₂ Fire Suppression', description: 'Cylinders, nozzles, piping, detection and panels quantified per zone.' },
      { icon: '🌀', title: 'Ventilation & Cooling', description: 'Split units, refrigerant piping, propeller fans and louvers.' },
      { icon: '📊', title: 'QTO vs BOQ', description: 'Model quantities compared with the tender BOQ, with every difference explained.' },
    ],
    gallery: [
      { src: IMG('electrical-room-model-qto', 'fire-co2-3d.webp'), caption: 'Fire-fighting model — five-zone CO₂ system, cylinders and piping', category: 'bim', size: 'lg' },
      { src: IMG('electrical-room-model-qto', 'hvac-3d.webp'), caption: 'HVAC model — split units, fans and louvers', category: 'bim', size: 'md' },
    ],
  },
]


export function getLatestProject(): Project | undefined {
  const latest = PROJECTS.filter((p) => p.latest)
  if (process.env.NODE_ENV !== 'production' && latest.length > 1) {
    throw new Error(`Expected at most one latest project, found ${latest.length}`)
  }
  return latest[0]
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured)
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === 'all') return PROJECTS
  return PROJECTS.filter((p) => p.category === category)
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const current = getProjectBySlug(slug)
  if (!current) return PROJECTS.slice(0, limit)
  const sameCategory = PROJECTS.filter((p) => p.slug !== slug && p.category === current.category)
  const others = PROJECTS.filter((p) => p.slug !== slug && p.category !== current.category)
  return [...sameCategory, ...others].slice(0, limit)
}
