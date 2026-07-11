export const SITE = {
  name: 'Mohamed Ayman Esmail',
  title: 'Mohamed Ayman Esmail — HVAC & BIM Engineer',
  description:
    'Senior HVAC & BIM Engineer delivering full MEP coordination, clash detection, shop drawings, and VRV system design for hospitals, universities, and landmark developments across Egypt and the GCC.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mohamed-ayman-portfolio-three.vercel.app', // update if you connect a custom domain
  email: 'm1401.ayman@gmail.com',
  phone: '+20 115 237 2983',
  whatsapp: 'https://wa.me/201152372983',
  location: 'Cairo, Egypt',
  cv: {
    onePage: '/files/Mohamed_Ayman_CV_OnePage.pdf',
    full: '/files/Mohamed_Ayman_CV_Full_Professional.pdf',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/mohamed-ayman-193203256?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    behance: 'https://www.behance.net/mohamedayman254',
    facebook: 'https://www.facebook.com/share/19C1ZRshiM/',
    instagram: 'https://www.instagram.com/m.ayman141?igsh=azhpZWNmOTl1czMy',
  },
}

export const NAV_LINKS = [
  { label: 'About',    href: '/about' },
  { label: 'Projects',  href: '/projects' },
  { label: 'Services',  href: '/services' },
  { label: 'Tools',     href: '/tools' },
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
  automation: 'Engineering Automation',
}

export const SOFTWARE_ITEMS = [
  { icon: '🏗️', name: 'Revit MEP',     type: 'BIM Modeling' },
  { icon: '🔍', name: 'Navisworks',    type: 'Clash Detection' },
  { icon: '✏️', name: 'AutoCAD',       type: '2D Drafting' },
  { icon: '🌡️', name: 'HAP',          type: 'Load Calculation' },
  { icon: '💨', name: 'Duct Sizer',    type: 'Duct Design' },
  { icon: '❄️', name: 'LATS HVAC',    type: 'Pipe Sizing' },
  { icon: '🔵', name: 'Daikin Server', type: 'VRV Selection' },
  { icon: '📊', name: 'ASHRAE',       type: 'Standards' },
  { icon: '📐', name: 'BIM 360',      type: 'Collaboration' },
  { icon: '📋', name: 'MS Office',    type: 'Documentation' },
  { icon: '🧠', name: 'HVAC Air Distribution Simulator', type: 'Engineering Automation' },
  { icon: '⚙️', name: 'Dynamo / pyRevit', type: 'BIM Automation' },
  { icon: '💻', name: 'JavaScript Engineering Tools', type: 'Workflow Automation' },
]

export const EXPERIENCE = [
  {
    years: 'Jul 2023 – Present',
    role: 'Technical Office & Sales Engineer',
    company: 'Progress HVAC Company · Cairo, Egypt',
    desc: 'Full-cycle HVAC design for 15+ projects spanning medical, commercial, hospitality, and residential. Load estimation, VRV selection, shop drawings, BOQ, site visits.',
  },
  {
    years: 'Mar 2024 – Present',
    role: 'Advanced BIM Diploma',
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
  'Revit MEP', 'AutoCAD', 'Navisworks', 'HAP', 'LATS HVAC',
  'Duct Sizer', 'Daikin VRV', 'ASHRAE', 'Clash Detection',
  '4D–7D BIM', 'BOQ', 'Shop Drawings', 'Engineering Automation',
]
