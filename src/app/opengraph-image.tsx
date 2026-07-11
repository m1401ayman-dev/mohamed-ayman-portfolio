import { ImageResponse } from 'next/og'
import { SITE } from '@/data/site'

export const runtime = 'edge'
export const alt     = `${SITE.name} — HVAC BIM Coordination`
export const size    = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#050505',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Gold top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: '#c8a84b' }} />

        {/* Gold line accent */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
          <div style={{ width: 48, height: 2, background: '#c8a84b' }} />
          <span style={{ color: '#c8a84b', fontSize: 14, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
            Available for BIM & HVAC Projects
          </span>
        </div>

        {/* Name */}
        <div style={{ fontSize: 72, fontWeight: 800, color: '#ffffff', lineHeight: 1, marginBottom: 16, letterSpacing: '-0.02em' }}>
          Mohamed Ayman
        </div>
        <div style={{ fontSize: 56, fontWeight: 300, color: '#c8a84b', lineHeight: 1, marginBottom: 40, fontStyle: 'italic' }}>
          Esmail
        </div>

        {/* Tagline */}
        <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.5)', marginBottom: 56, fontWeight: 300 }}>
          HVAC BIM Coordination · VRV Engineering · Cairo, Egypt
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 48 }}>
          {[
            ['8+',  'Projects'],
            ['3+',  'Years'],
            ['LOD',  '350–400'],
            ['2', 'Countries'],
          ].map(([val, label]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#c8a84b' }}>{val}</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom url */}
        <div style={{ position: 'absolute', bottom: 40, right: 80, fontSize: 14, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em' }}>
          {SITE.url.replace('https://', '')}
        </div>
      </div>
    ),
    { ...size }
  )
}
