export const SITE = {
  name: 'Mohamed Ayman Esmail',
  title: 'Mohamed Ayman Esmail — HVAC & BIM Engineer',
  description:
    'HVAC & MEP BIM Engineer based in Cairo, delivering MEP coordination, clash detection, shop drawings and VRV design for hospitals, schools and large developments in Egypt, Saudi Arabia, Qatar, the UAE and the USA.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mohamed-ayman-portfolio-three.vercel.app', // update if you connect a custom domain
  email: 'm1401.ayman@gmail.com',
  phone: '+20 115 237 2983',
  whatsapp: 'https://wa.me/201152372983',
  location: 'Cairo, Egypt',
  /** Mohamed's business site: services and quotes. This site is about him as an engineer. */
  business: { name: 'MAE Engineering', url: 'https://maeengineers.com' },
  cv: {
    onePage: '/files/Mohamed_Ayman_CV_2026.pdf',
    full: '/files/Mohamed_Ayman_CV_2026.pdf',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/mohamed-ayman-193203256?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    behance: 'https://www.behance.net/mohamedayman254',
    facebook: 'https://www.facebook.com/share/19C1ZRshiM/',
    instagram: 'https://www.instagram.com/m.ayman141?igsh=azhpZWNmOTl1czMy',
  },
}

export const NAV_LINKS = [
  { label: 'Projects',  href: '/projects' },
  { label: 'Services',  href: '/services' },
  { label: 'About',     href: '/about' },
  { label: 'Contact',   href: '/contact' },
]

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: 'Privacy', href: '/privacy' },
]

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'All',
  medical: 'Medical',
  residential: 'Residential',
  commercial: 'Commercial',
  education: 'Education',
  'mixed-use': 'Mixed-Use',
  training: 'Training',
}

export const SOFTWARE_ITEMS = [
  { icon: '🏗️', name: 'Revit MEP',     type: 'BIM Modeling' },
  { icon: '🔍', name: 'Navisworks',    type: 'Clash Detection' },
  { icon: '✏️', name: 'AutoCAD',       type: '2D Drafting' },
  { icon: '🌡️', name: 'HAP',          type: 'Load Calculation' },
  { icon: '🏠', name: 'ACCA Manual J / D', type: 'US Load & Duct Design' },
  { icon: '💨', name: 'Duct Sizer',    type: 'Duct Design' },
  { icon: '❄️', name: 'LATS HVAC',    type: 'Pipe Sizing' },
  { icon: '🔵', name: 'Daikin Server', type: 'VRV Selection' },
  { icon: '📊', name: 'ASHRAE',       type: 'Standards' },
  { icon: '📐', name: 'BIM 360',      type: 'Collaboration' },
  { icon: '📋', name: 'MS Office',    type: 'Documentation' },
  { icon: '⚙️', name: 'Dynamo / pyRevit', type: 'BIM Automation' },
]

export const EXPERIENCE = [
  {
    years: '2022 – Present',
    role: 'Founder & MEP BIM Consultant',
    company: 'MAE Engineering (freelance) · Remote',
    url: 'https://maeengineers.com',
    desc: 'Overflow design and BIM capacity for contractors and BIM firms in Egypt, the GCC and the USA. LOD 500 as-built MEP models for a school campus in Saudi Arabia (588 sheets), hospital MEP coordination in Cairo (1,000+ clashes closed), full MEP design for an office HQ in Riyadh, MEP shop drawings for residential buildings in Qatar, HVAC shop drawings for a private palace in Abu Dhabi, and HVAC design with HAP for US architects and ACCA Manual J / S / D for US homeowners.',
  },
  {
    years: 'Jul 2023 – Present',
    role: 'Technical Office & Sales Engineer',
    company: 'Progress Engineering Co. · Cairo, Egypt',
    desc: 'HVAC contractor: designed 10+ HVAC systems end to end (loads, selection, duct and pipe sizing, shop drawings, BOQ). Modeled a medical-facility central plant and coordinated 36 AHUs in Revit MEP. VRV/VRF selections, submittals, tenders and site visits.',
  },
  {
    years: '2024',
    role: 'Advanced BIM Diploma, Mechanical Track (completed Nov 2024)',
    company: 'Kaitech Academy · Cairo, Egypt',
    desc: 'Revit MEP modeling, family creation, clash detection, worksharing, Navisworks, 4D–7D BIM simulation.',
  },
  {
    years: '2018–2023',
    role: 'B.Sc. Mechanical Engineering',
    company: 'Cairo University · Faculty of Engineering',
    desc: 'Graduation project: Full HVAC BIM model for Bank Misr building using Revit, HAP, LATS HVAC. Team Leader.',
  },
  {
    years: '2016–Present',
    role: 'Co-Founder',
    company: 'Swaed · Charitable Organization',
    desc: 'Community impact initiative — engineering skills and social responsibility working in parallel.',
  },
]

export const SKILLS = [
  'Revit MEP', 'AutoCAD', 'Navisworks', 'HAP', 'Manual J', 'Manual D', 'LATS HVAC',
  'Duct Sizer', 'Daikin VRV', 'ASHRAE', 'Clash Detection',
  '4D–7D BIM', 'BOQ', 'Shop Drawings', 'Dynamo', 'pyRevit',
]
