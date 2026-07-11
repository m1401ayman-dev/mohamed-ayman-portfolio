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
      'Responsible for HVAC composite shop drawings across all floors, chilled and heating water pipe sizing and routing, and Revit MEP modeling of structural and mechanical elements for clash detection.',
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
    ],
    stats: [
      { value: '3',     label: 'Key Levels Coordinated' },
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
    slug: 'kaitech-fire-pump-training',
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
    tags: ['AutoCAD', 'IFC Stage', 'Plumbing', 'PPR/HDPE Piping'],
    cover: IMG('sana-business-park', 'cover.jpg'),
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
      'Produced complete plumbing shop drawing package: ground floor water supply layout, valve room sections, toilet plumbing details, and service corridor routing — all issued for construction approval.',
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
    ],
    gallery: [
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
      'Upper roof outdoor unit yard required careful layout for 20+ RXYTQ20U units without exceeding structural roof loading zones',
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
      { value: '20+',     label: 'Outdoor Units (RXYTQ20U)' },
      { value: 'M1',      label: 'Building Designation' },
      { value: '1:100',   label: 'Drawing Scale @ A1' },
    ],
    scope: [
      { icon: '🛍️', title: 'Retail & F&B Zoning', description: 'Modular VRV branches per retail bay for flexible tenant fit-out.' },
      { icon: '🏢', title: 'Office Floor Systems', description: 'Consistent VRV system numbering across multi-wing office floors.' },
      { icon: '🔼', title: 'Roof Outdoor Unit Yard', description: '20+ outdoor units clustered by riser proximity for efficient piping.' },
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
  {
    slug: 'hvac-air-distribution-simulator',
    name: 'AirGrid Pro v5',
    shortName: 'HVAC Simulator Pro',
    category: 'automation',
    tags: ['Engineering Automation', 'HVAC Design', 'Interactive Tool', 'JavaScript'],
    cover: '/images/tools/hvac-simulator-preview.svg',
    featured: true,
    meta: { location: 'Cairo', country: 'Egypt', year: '2026', status: 'in-progress', scale: 'Single-file Offline Engineering Application' },
    overview: 'A personal engineering software project developed to turn early-stage HVAC air-distribution logic into a visual, traceable workflow for diffuser placement, occupied-zone comfort, airflow balance, custom layouts and technical reporting.',
    role: 'Defined the engineering workflow, calculation assumptions, user experience and reporting structure, then developed and iterated the tool as an offline-capable single-file application integrated into the portfolio.',
    challenges: [
      'Making preliminary airflow calculations transparent without presenting them as CFD or certified manufacturer selection.',
      'Combining custom outlet placement, unit conversion, multi-room state and reporting inside one offline HTML application.',
      'Presenting velocity, throw, balance and placement warnings in a way that remains useful to practicing HVAC engineers.'
    ],
    solutions: [
      'Built a room-wide velocity-field overlay supported by visible methodology and engineering limitations.',
      'Added supply, return and exhaust workflows with custom placement, validation and project-level summaries.',
      'Created exportable project data, schedules, plan graphics and printable technical reports.'
    ],
    deliverables: ['Interactive HVAC simulator application','2D and isometric 3D visualization','Custom outlet and obstruction layout','Multi-room project workflow','JSON, CSV, SVG, PNG and report exports','Editable generic diffuser library'],
    stats: [{value:'2D + 3D',label:'Visual Study Modes'},{value:'SI / IP',label:'Unit Systems'},{value:'Multi-room',label:'Project Workflow'},{value:'Offline',label:'Single-file Application'}],
    scope: [
      {icon:'💨',title:'Air Distribution Logic',description:'Preliminary throw, velocity, coverage and occupied-zone indicators.'},
      {icon:'📐',title:'Custom Engineering Layout',description:'Supply, return, exhaust and obstruction placement with dimensional feedback.'},
      {icon:'📊',title:'Reporting & Export',description:'Schedules, warnings, project JSON and presentation-ready technical outputs.'},
      {icon:'⚙️',title:'Engineering Automation',description:'HVAC design judgement translated into a reusable interactive workflow.'}
    ],
    gallery: [{src:'/images/tools/hvac-simulator-preview.svg',caption:'AirGrid Pro v5 — engineering workspace',category:'automation',size:'lg'}]
  }

]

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
