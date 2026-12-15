/**
 * Act I engine: one canvas, one camera, one scroll progress. Every frame is a pure function of progress, so
 * scrubbing backwards never snaps: the scene is recomputed, not replayed. Geometry is the real centreline data
 * derived from the author's IFC models (public/journey/*.json).
 */
type Seg = Float32Array // ax,ay,az,bx,by,bz per segment
type Group = { floor: number; key: string; segs: Seg; extra?: Float32Array; cat?: Uint8Array; dz?: Float32Array; w?: Float32Array }
export type Anchor = { m: [number, number, number]; yaw: number; w: number }
export type Ctx = { meshFloors?: Set<number>; hdr: Anchor; o2: Anchor; c4: [number, number]; lp: Group[]; hero: Group[]; plant: Group[]; eq: [string, number, number, number][]; dm: Group[]; old: Group[]; lpFloorZ: number[] }

const LPC: Record<string, string> = { sup: '#2BB3C0', ret: '#E08A1E', exh: '#D9B52B', ahu: '#5aa58c', chw: '#7EA2F5', hw: '#E06B55' }
const DMC: Record<string, string> = { O2: '#3dbb7a', MA: '#e0b020', MV: '#9aa8bf', SA: '#e0584a', CO2: '#a8aeb4', AGSS: '#b07ad6' }
const PC: Record<string, string> = { chws: '#4f7fe8', chwr: '#9fbaf5', cws: '#E06B55', cwr: '#eaa08f' }
const CHG = ['', '#8a98a3', '#E0A21E', '#e46399']

function group(flat: number[], stride: number, keys: string[], floorAt: number | null, keyAt: number, geoAt: number) {
  const map = new Map<string, number[]>()
  for (let i = 0; i < flat.length; i += stride) {
    const f = floorAt === null ? 0 : flat[i + floorAt], k = keys[flat[i + keyAt]]
    const id = `${f}|${k}`; if (!map.has(id)) map.set(id, [])
    map.get(id)!.push(...flat.slice(i + geoAt, i + geoAt + 6), ...flat.slice(i + geoAt + 6, i + stride))
  }
  const out: Group[] = []
  const extraN = stride - geoAt - 6
  for (const [id, arr] of map) {
    const [f, k] = id.split('|'); const n = arr.length / (6 + extraN)
    const segs = new Float32Array(n * 6), extra = new Float32Array(n * Math.max(extraN, 1))
    for (let j = 0; j < n; j++) { for (let q = 0; q < 6; q++) segs[j * 6 + q] = arr[j * (6 + extraN) + q]; for (let q = 0; q < extraN; q++) extra[j * extraN + q] = arr[j * (6 + extraN) + 6 + q] }
    out.push({ floor: Number(f), key: k, segs, extra })
  }
  return out
}

export async function loadHero(): Promise<Pick<Ctx, 'hero' | 'lpFloorZ'> & { z4: number }> {
  const h = await fetch('/journey/hero.json?v=83').then(r => r.json())
  const hero = group(h.s, 9, h.sys, 0, 1, 2).map(g => ({ ...g, w: g.extra }))
  let z = 0, n = 0; for (let i = 0; i < h.s.length; i += 9) { z += h.s[i + 4]; n++ }
  return { hero, lpFloorZ: [], z4: n ? z / n : 24 }
}
export async function loadRest(): Promise<Omit<Ctx, 'hero'>> {
  const [lpj, pj, dj] = await Promise.all(['laplaza', 'plant', 'demerdash'].map(n => fetch(`/journey/${n}.json?v=83`).then(r => r.json())))
  const lp = group(lpj.s, 9, lpj.sys, 0, 1, 2).map(g => ({ ...g, w: g.extra }))
  const zs: number[][] = lpj.floors.map(() => [])
  for (let i = 0; i < lpj.s.length; i += 9) zs[lpj.s[i]].push(lpj.s[i + 4])
  const lpFloorZ = zs.map(a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0)
  const i4 = lpj.floors.indexOf('4TH'); let mx = 1e9, Mx = -1e9, my = 1e9, My = -1e9
  for (let i = 0; i < lpj.s.length; i += 9) if (lpj.s[i] === i4) { mx = Math.min(mx, lpj.s[i + 2]); Mx = Math.max(Mx, lpj.s[i + 2]); my = Math.min(my, lpj.s[i + 3]); My = Math.max(My, lpj.s[i + 3]) }
  const c4: [number, number] = [(mx + Mx) / 2, (my + My) / 2]
  const plant = group(pj.s, 8, pj.sys, null, 0, 1).map(g => ({ ...g, w: g.extra }))
  const dm = group(dj.s, 10, dj.sys, 0, 1, 2).map(g => {
    const n = g.segs.length / 6, cat = new Uint8Array(n), dz = new Float32Array(n)
    for (let j = 0; j < n; j++) { cat[j] = g.extra![j * 2]; dz[j] = g.extra![j * 2 + 1] }
    return { ...g, cat, dz }
  })
  const old = group(dj.old, 7, dj.sys, null, 0, 1)
  // the two ends of the transition: the plant's largest chilled-water header and a long oxygen main
  const pick = (g: Group | undefined, score: (w: number, len: number, dz: number) => number): Anchor => {
    let best = -1, a: Anchor = { m: [0, 0, 0], yaw: 0, w: 0.5 }
    if (!g) return a
    for (let j = 0; j < g.segs.length / 6; j++) {
      const o = j * 6, dx = g.segs[o + 3] - g.segs[o], dy = g.segs[o + 4] - g.segs[o + 1], dz = g.segs[o + 5] - g.segs[o + 2]
      const len = Math.hypot(dx, dy, dz), w = g.w ? g.w[j] : 0.02, sc = score(w, len, Math.abs(dz))
      if (sc > best) { best = sc; a = { m: [(g.segs[o] + g.segs[o + 3]) / 2, (g.segs[o + 1] + g.segs[o + 4]) / 2, (g.segs[o + 2] + g.segs[o + 5]) / 2], yaw: Math.atan2(dy, dx), w } }
    }
    return a
  }
  const hdr = pick(plant.find(g => g.key === 'chws'), (w, len, dz) => dz > 0.3 ? -1 : w * 10 + Math.min(len, 12))
  const o2 = pick(dm.find(g => g.key === 'O2' && g.floor === 0), (w, len, dz) => dz > 0.1 ? -1 : len)
  return { lp, lpFloorZ, c4, plant, eq: pj.eq, dm, old, hdr, o2 }
}

// ---------- scene keyframes (progress 0..1) ----------
export type K = {
  p: number; tx: number; ty: number; tz: number; yaw: number; pitch: number; dist: number; fov: number
  lpA: number; focus: number; lpEx: number; lpSys: number[]; plantA: number; plantSys: number[]; bridge: number
  dmA: number; dmEx: number; dmSys: number[]; dmFocus: number; early: number; zMix: number; route: number; catCol: number; lw: number; frame: number; sx: number; swap: number; wash: number; wmix: number
}
const A6 = (...v: number[]) => v
const base: Omit<K, 'p'> = { tx: 0, ty: 0, tz: 22, yaw: 0.66, pitch: 0.62, dist: 34, fov: 0.9, lpA: 1, focus: 0, lpEx: 0, lpSys: A6(1, 1, 1, 1, 1, 1), plantA: 0, plantSys: [1, 1, 1, 1], bridge: 0, dmA: 0, dmEx: 0, dmSys: A6(1, 1, 1, 1, 1, 1), dmFocus: 0, early: 0, zMix: 1, route: 1, catCol: 0, lw: 1.7, frame: 0, sx: 0, swap: 0, wash: 0, wmix: 0 }
const k = (p: number, o: Partial<K>, prev: K): K => ({ ...prev, ...o, p })
const NA: Anchor = { m: [0, 0, 4], yaw: 0.7, w: 1 }
export function buildKeys(fz: (name: string) => number, c4: [number, number] = [0, 0], hdr: Anchor = NA, o2: Anchor = { m: [0, 0, 7.5], yaw: 0, w: 0.02 }): K[] {
  const z4 = fz('4TH'), ks: K[] = []
  const add = (p: number, o: Partial<K>) => ks.push(k(p, o, ks.length ? ks[ks.length - 1] : { ...base, p: 0 }))
  // Hero: inside the 4th-floor ceiling
  // hero: a composed three-quarter view into the 4th-floor ceiling, set to the right of the name
  add(0, { tz: z4, tx: 6, ty: -4, dist: 52, pitch: .5, yaw: .62, fov: .78, focus: 1, lw: 2.2, sx: .2 })
  add(.05, { yaw: .68 })
  // Pull back: floor → stack → exploded building
  add(.13, { dist: 105, pitch: .5, focus: 1, lw: 1.5, yaw: .74, tx: 0, ty: 0, sx: .08 })
  add(.2, { dist: 265, tz: z4 - 45, pitch: .42, focus: 0, lpEx: 1, lw: 1.1, yaw: .78, sx: .14 })
  add(.235, { yaw: .8 })
  // Scale story: one system at a time
  add(.26, { lpSys: A6(1, 1, 1, 1, .12, .12), yaw: .82 })
  add(.29, { lpSys: A6(1, .12, .12, .12, .12, .12), yaw: .84 })
  add(.32, { lpSys: A6(.12, .12, 1, .12, .12, .12), yaw: .86 })
  add(.35, { lpSys: A6(.12, .12, .12, .12, 1, 1), yaw: .88 })
  add(.37, { lpSys: A6(1, 1, 1, 1, 1, 1) })
  // Floor dive: 4th floor becomes the plan
  add(.44, { focus: 1, lpEx: 0, tz: z4, tx: c4[0], ty: c4[1], dist: 125, pitch: 1.2, yaw: 0.2, lw: 1.3, sx: .06 })
  add(.49, { pitch: 1.5695, yaw: 0, dist: 185, fov: .5, lw: 1.4, sx: .03 })
  add(.53, {})
  // CHW survives: everything else recedes, plant comes in
  add(.56, { lpSys: A6(0, 0, 0, 0, 1, .15), lw: 1.8 })
  add(.6, { lpA: 0, plantA: 1, bridge: 0, tx: 0, ty: 0, tz: 4, dist: 115, sx: .14, pitch: .62, yaw: .7, fov: .7, lw: 1.3 })
  add(.63, { yaw: .76, plantSys: [1, 1, .15, .15] })
  add(.66, { yaw: .8, plantSys: [.35, .35, 1, 1] })
  add(.69, { yaw: .84, plantSys: [1, 1, 1, 1] })
  // Transition: the camera flies into the plant's largest chilled-water header. Inside the pipe the water
  // turns into oxygen, and the camera backs out of an oxygen main in Al-Demerdash. The scene change happens
  // while the pipe fills the frame, so nothing cuts.
  add(.705, { plantSys: [.12, .12, .06, .06], bridge: 1, tx: hdr.m[0], ty: hdr.m[1], tz: hdr.m[2], dist: 24, pitch: .42, yaw: hdr.yaw, sx: 0, fov: .7, lw: 1.5 })
  add(.722, { dist: Math.max(0.7, hdr.w * 1.05), pitch: .22, wash: .12 })
  add(.732, { wash: 1, wmix: 0 })
  add(.742, { wmix: 1 })
  add(.748, { plantA: 0, bridge: 0, dmA: 1, dmEx: 0, tx: o2.m[0], ty: o2.m[1], tz: o2.m[2], dist: 3.2, pitch: .35, yaw: o2.yaw, lw: 2.6 })
  add(.757, { wash: 0 })
  add(.775, { dmEx: 1, tx: 0, ty: 0, tz: 18, dist: 160, pitch: .55, yaw: .7, sx: .14, lw: 1.2 })
  // Six systems, the big three one at a time
  add(.8, { dmSys: A6(1, .1, .1, .1, .1, .1) })
  add(.82, { dmSys: A6(.1, 1, .1, .1, .1, .1) })
  add(.84, { dmSys: A6(.1, .1, 1, .1, .1, .1) })
  add(.86, { dmSys: A6(.1, .1, .1, 1, 1, 1) })
  // First floor becomes the environment, tilted so elevation changes read
  add(.875, { dmSys: A6(1, 1, 1, 1, 1, 1), dmFocus: 1, dmEx: 0, tz: 7.5, dist: 92, pitch: .95, yaw: .35, sx: .12 })
  add(.882, {})
  add(.89, { early: 1, zMix: 0, route: 0, catCol: 1 })
  add(.905, {})
  add(.925, { zMix: 1 })
  add(.945, { route: 1 })
  add(.96, { catCol: 0, early: 0, pitch: 1.5695, yaw: 0, dist: 118, fov: .5, sx: .1 })
  add(.975, {})
  add(1, { frame: 1, sx: 0 })
  return ks
}
const ease = (t: number) => t * t * (3 - 2 * t)
export function sample(keys: K[], p: number): K {
  if (p <= keys[0].p) return keys[0]
  for (let i = 1; i < keys.length; i++) {
    const b = keys[i]; if (p > b.p) continue
    const a = keys[i - 1], t = ease((p - a.p) / Math.max(1e-6, b.p - a.p)), o = { ...a, p } as K
    for (const key of Object.keys(a) as (keyof K)[]) {
      const va = a[key], vb = b[key]
      if (Array.isArray(va) && Array.isArray(vb)) (o[key] as number[]) = va.map((x, j) => x + (vb[j] - x) * t)
      else if (typeof va === 'number' && typeof vb === 'number') (o[key] as number) = va + (vb - va) * t
    }
    return o
  }
  return keys[keys.length - 1]
}

// ---------- drawing ----------
export function draw(c: CanvasRenderingContext2D, W: number, H: number, s: K, d: Partial<Ctx>, time: number, frameRect: { x: number; y: number; w: number; h: number } | null) {
  c.clearRect(0, 0, W, H)
  const drift = Math.sin(time * 0.15) * 0.012 * (1 - Math.min(1, s.p / 0.06))
  const yaw = s.yaw + drift, pitch = Math.min(1.5695, s.pitch)
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
  const fwd = [-cp * sy, cp * cy, -sp] // camera looks toward target
  const cam = [s.tx - fwd[0] * s.dist, s.ty - fwd[1] * s.dist, s.tz - fwd[2] * s.dist]
  const rgt = [cy, sy, 0], up = [rgt[1] * fwd[2] - rgt[2] * fwd[1], rgt[2] * fwd[0] - rgt[0] * fwd[2], rgt[0] * fwd[1] - rgt[1] * fwd[0]]
  let f = (H / 2) / Math.tan(s.fov / 2), ox = W / 2 + s.sx * W, oy = H / 2
  if (frameRect && s.frame > 0) { const e = ease(s.frame); const sc = 1 - e * (1 - Math.min(frameRect.w / W, frameRect.h / H)); f *= sc; ox += (frameRect.x + frameRect.w / 2 - W / 2) * e; oy += (frameRect.y + frameRect.h / 2 - H / 2) * e }
  const P = (x: number, y: number, z: number, out: number[], o: number) => {
    const dx = x - cam[0], dy = y - cam[1], dz = z - cam[2]
    const zc = dx * fwd[0] + dy * fwd[1] + dz * fwd[2]; if (zc < 0.08) return false
    out[o] = ox + (dx * rgt[0] + dy * rgt[1] + dz * rgt[2]) * f / zc; out[o + 1] = oy - (dx * up[0] + dy * up[1] + dz * up[2]) * f / zc; return true
  }
  const tmp = [0, 0, 0, 0]
  const stroke = (segs: Seg, color: string, alpha: number, lw: number, zOff: number, dzArr?: Float32Array, mix = 1, cat?: Uint8Array, only?: number, len = 1, dx = 0) => {
    if (alpha < 0.01) return
    c.globalAlpha = Math.min(1, alpha); c.strokeStyle = color; c.lineWidth = lw; c.beginPath()
    const n = segs.length / 6
    for (let j = 0; j < n; j++) {
      if (cat && only !== undefined && cat[j] !== only) continue
      const o = j * 6, zz = zOff + (dzArr ? dzArr[j] * (1 - mix) : 0)
      if (!P(segs[o] + dx, segs[o + 1], segs[o + 2] + zz, tmp, 0) || !P(segs[o + 3] + dx, segs[o + 4], segs[o + 5] + zz, tmp, 2)) continue
      c.moveTo(tmp[0], tmp[1]); c.lineTo(tmp[0] + (tmp[2] - tmp[0]) * len, tmp[1] + (tmp[3] - tmp[1]) * len)
    }
    c.stroke()
  }
  c.lineCap = 'round'; c.lineJoin = 'round'
  // Double-line drawing, the way ducts are drawn on HVAC sheets: each segment becomes its real-width outline
  // (two edges and the joint lines at both ends) with a light tint between. Narrow items stay single-line.
  const band = (segs: Seg, ws: Float32Array | undefined, color: string, alpha: number, zOff: number, dx: number, minW: number) => {
    if (alpha < 0.01) return
    const n = segs.length / 6
    const quads: number[] = [], thin: number[] = []
    for (let j = 0; j < n; j++) {
      const o = j * 6
      let ax = segs[o] + dx, ay = segs[o + 1], az = segs[o + 2] + zOff, bx = segs[o + 3] + dx, by = segs[o + 4], bz = segs[o + 5] + zOff
      // fittings are not in the data: extend each run by half its width at both ends so elbows and tees close up
      const sl = Math.hypot(bx - ax, by - ay, bz - az) || 1, e = (ws ? ws[j] : 0) * 0.5 / sl
      ax -= (bx - ax) * e; ay -= (by - ay) * e; az -= (bz - az) * e; bx += (bx - ax) * e / (1 + e); by += (by - ay) * e / (1 + e); bz += (bz - az) * e / (1 + e)
      if (!P(ax, ay, az, tmp, 0) || !P(bx, by, bz, tmp, 2)) continue
      const mx = (ax + bx) / 2 - cam[0], my = (ay + by) / 2 - cam[1], mz = (az + bz) / 2 - cam[2]
      const zc = mx * fwd[0] + my * fwd[1] + mz * fwd[2]
      const w = Math.min(60, (ws ? ws[j] : 0.1) * f / zc)
      if (w < 3.2) { thin.push(tmp[0], tmp[1], tmp[2], tmp[3]); continue }
      let vx = tmp[2] - tmp[0], vy = tmp[3] - tmp[1]; const L = Math.hypot(vx, vy) || 1; vx /= L; vy /= L
      const px = -vy * w / 2, py = vx * w / 2
      quads.push(tmp[0] + px, tmp[1] + py, tmp[2] + px, tmp[3] + py, tmp[2] - px, tmp[3] - py, tmp[0] - px, tmp[1] - py)
    }
    const a0 = Math.min(1, alpha)
    if (quads.length) {
      c.beginPath()
      for (let i = 0; i < quads.length; i += 8) { c.moveTo(quads[i], quads[i + 1]); c.lineTo(quads[i + 2], quads[i + 3]); c.lineTo(quads[i + 4], quads[i + 5]); c.lineTo(quads[i + 6], quads[i + 7]); c.closePath() }
      c.globalAlpha = a0 * 0.2; c.fillStyle = color; c.fill()
      c.globalAlpha = a0; c.strokeStyle = color; c.lineWidth = 1.15; c.stroke()
    }
    if (thin.length) {
      c.globalAlpha = a0; c.strokeStyle = color; c.lineWidth = Math.max(1, minW * 0.8); c.beginPath()
      for (let i = 0; i < thin.length; i += 4) { c.moveTo(thin[i], thin[i + 1]); c.lineTo(thin[i + 2], thin[i + 3]) }
      c.stroke()
    }
  }
  const lpKeys = ['sup', 'ret', 'exh', 'ahu', 'chw', 'hw']
  const lpGroups = (d.lp && d.lp.length ? d.lp : d.hero) ?? []
  if (s.lpA > 0.01) for (const g of lpGroups) {
    if (d.meshFloors?.has(g.floor)) continue // drawn as real geometry by meshLayer
    const is4 = g.floor === 7, fa = is4 ? 1 : 1 - s.focus
    const si = lpKeys.indexOf(g.key), w = (g.key === 'chw' || g.key === 'hw' ? 1.15 : 1) * s.lw
    band(g.segs, g.w, LPC[g.key], s.lpA * fa * s.lpSys[si] * 0.92, (g.floor - 7) * 18 * s.lpEx, 0, w * 0.7)
  }
  const pk = ['chws', 'chwr', 'cws', 'cwr']
  if (d.plant) {
    for (const g of d.plant) {
      const si = pk.indexOf(g.key)
      band(g.segs, g.w, PC[g.key], s.plantA * s.plantSys[si], 0, -ease(s.swap) * 170, s.lw)
    }
    if (s.plantA > 0.05 && d.eq) {
      c.globalAlpha = s.plantA * Math.min(s.plantSys[0], 1)
      for (const [t, x, y, z] of d.eq) { if (!P(x - ease(s.swap) * 170, y, z, tmp, 0)) continue; c.fillStyle = t === 'ct' ? '#E06B55' : t === 'ch' ? '#EFEAE2' : '#E0A21E'; const r = t === 'pu' ? 2.5 : 4; c.fillRect(tmp[0] - r, tmp[1] - r, r * 2, r * 2) }
    }
    if (s.bridge > 0) { // the longest supply header survives and turns into oxygen
      const g = d.plant.find(x => x.key === 'chws'); if (g) {
        const t = Math.min(1, Math.max(0, s.bridge - 1))
        const col = t < .5 ? PC.chws : DMC.O2
        band(g.segs, g.w, col, Math.min(1, s.bridge) * (1 - t * .6), 0, -ease(s.swap) * 170, s.lw * 1.4)
      }
    }
  }
  if (d.dm && s.dmA > 0.01) {
    const gk = ['O2', 'MA', 'MV', 'SA', 'CO2', 'AGSS']
    for (const g of d.dm) {
      const fa = g.floor === 0 ? 1 : 1 - s.dmFocus, zOff = g.floor * 14 * s.dmEx
      const si = gk.indexOf(g.key), a = s.dmA * fa * s.dmSys[si]
      if (g.floor === 0 && s.catCol > 0.01 && g.cat) {
        // unchanged
        stroke(g.segs, s.catCol > .5 ? CHG[1] : DMC[g.key], a, s.lw, zOff, undefined, 1, g.cat, 1)
        // re-levelled: rises/falls from its earlier elevation
        stroke(g.segs, s.zMix > 0.02 ? CHG[2] : '#6D7D88', a, s.lw * 1.2, zOff, g.dz, s.zMix, g.cat, 2)
        // modified in plan: redrawn
        stroke(g.segs, CHG[3], a * s.route, s.lw * 1.2, zOff, undefined, 1, g.cat, 3, Math.max(0.001, s.route))
      } else stroke(g.segs, DMC[g.key], a, s.lw * 1.25, zOff, undefined, 1, undefined, undefined, 1, 0)
    }
    if (d.old && s.early > 0.01) for (const g of d.old) stroke(g.segs, '#6D7D88', s.early * (1 - s.route) * 0.9, s.lw, 0)
  }
  if (s.wash < 0.995) {
    const v = c.createRadialGradient(W * .18, H * .72, 0, W * .18, H * .72, Math.max(W, H) * .6)
    v.addColorStop(0, 'rgba(15,30,43,.86)'); v.addColorStop(.55, 'rgba(15,30,43,.5)'); v.addColorStop(1, 'rgba(15,30,43,0)')
    c.globalAlpha = 1 - s.wash; c.fillStyle = v; c.fillRect(0, 0, W, H)
  }
  if (s.wash > 0.005) { // inside the pipe: the interior fills the frame, chilled water turning into oxygen
    const mix = (x: number, y: number) => Math.round(x + (y - x) * s.wmix)
    const col = `rgb(${mix(22, 20)},${mix(52, 92)},${mix(122, 62)})`, rim = `rgb(${mix(79, 61)},${mix(127, 187)},${mix(232, 122)})`
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rim); g.addColorStop(.18, col); g.addColorStop(.82, col); g.addColorStop(1, rim)
    c.globalAlpha = s.wash; c.fillStyle = g; c.fillRect(0, 0, W, H)
    c.globalAlpha = s.wash * .5; c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath()
    for (let i = 0; i < 9; i++) { const y = H * (.12 + i * .095) + Math.sin(time * .6 + i) * 3; c.moveTo(0, y); c.lineTo(W, y) } // flow streaks along the pipe
    c.stroke()
  }
  if (frameRect && s.frame > 0.02) { c.globalAlpha = s.frame; c.strokeStyle = 'rgba(239,234,226,.35)'; c.lineWidth = 1; c.strokeRect(frameRect.x, frameRect.y, frameRect.w, frameRect.h) }
  c.globalAlpha = 1
}
