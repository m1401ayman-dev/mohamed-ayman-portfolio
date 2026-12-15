/**
 * The La Plaza HVAC model as real, lit geometry (ductwork with its fittings, pipes, terminals, FCUs), rendered
 * with three.js under the line canvas. It follows exactly the same camera keyframes as journeyEngine, so the
 * two layers never disagree. Floors stream in separately; the 4th floor comes first for the hero.
 */
import type { K } from './journeyEngine'

type Part = { c: string; vo: number; vn: number; io: number; in: number }
type Meta = { cats: string[]; storeys: Record<string, { file: string; min: number[]; range: number[]; parts: Part[] }> }
const FL = ['Bas-2', 'Bas-1', 'Garden', 'GND', '1ST', '2ND', '3RD', '4TH', '5TH', 'Roof']
// galvanised sheet metal, lightly tinted by system so isolation still reads
const TINT: Record<string, string> = { sup: '#86bcc7', ret: '#cda57d', exh: '#cbbf82', ahu: '#93b8a9', chw: '#6f93e0', hw: '#d9705e', pipe: '#8a939a', term: '#d2d8dc', fcu: '#9aa5ad', equip: '#d4a33a', other: '#8a939a' }
const SYS = ['sup', 'ret', 'exh', 'ahu', 'chw', 'hw']

export async function createMeshLayer(canvas: HTMLCanvasElement) {
  const THREE = await import('three')
  const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
  const meta: Meta = await fetch('/journey/mesh/meta.json?v=84').then(r => r.json())
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  scene.fog = new THREE.Fog(0x0f1e2b, 40, 400)
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-40, 80, 60); scene.add(key)
  scene.add(new THREE.HemisphereLight(0xdfe8ee, 0x0f1e2b, 0.55))
  const cam = new THREE.PerspectiveCamera(50, 1, 0.05, 3000)
  const groups: Record<string, InstanceType<typeof THREE.Group>> = {}
  const mats: Record<string, InstanceType<typeof THREE.MeshStandardMaterial>> = {}
  const loaded = new Set<string>()
  FL.forEach(s => { const g = new THREE.Group(); groups[s] = g; scene.add(g) })

  async function load(st: string) {
    const m = meta.storeys[st]; if (!m || loaded.has(st)) return; loaded.add(st)
    const blob = await fetch(`/journey/mesh/${m.file}?v=84`).then(r => r.blob())
    const buf = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    for (const p of m.parts) {
      const q = new Uint16Array(buf, p.vo, p.vn * 3), pos = new Float32Array(p.vn * 3)
      for (let i = 0; i < p.vn; i++) { // IFC z-up → three y-up
        const x = m.min[0] + q[i * 3] / 65535 * m.range[0], y = m.min[1] + q[i * 3 + 1] / 65535 * m.range[1], z = m.min[2] + q[i * 3 + 2] / 65535 * m.range[2]
        pos[i * 3] = x; pos[i * 3 + 1] = z; pos[i * 3 + 2] = -y
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.io, p.in), 1)); g.computeVertexNormals()
      const id = `${st}|${p.c}`
      mats[id] ??= new THREE.MeshStandardMaterial({ color: TINT[p.c] ?? '#8a939a', metalness: 0.62, roughness: 0.34, envMapIntensity: 0.95, side: THREE.DoubleSide })
      const mesh = new THREE.Mesh(g, mats[id]); mesh.userData.c = p.c; groups[st].add(mesh)
    }
    renderer.compile(scene, cam) // warm shaders before the layer is ever shown
  }

  let W = 0, H = 0
  function size(w: number, h: number) { W = w; H = h; renderer.setSize(w, h, false) }
  function render(s: K, time: number) {
    const drift = Math.sin(time * 0.15) * 0.012 * (1 - Math.min(1, s.p / 0.06))
    const yaw = s.yaw + drift, pitch = Math.min(1.5695, s.pitch)
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw)
    const fwd = [-cp * sy, cp * cy, -sp], camW = [s.tx - fwd[0] * s.dist, s.ty - fwd[1] * s.dist, s.tz - fwd[2] * s.dist]
    const rgt = [cy, sy, 0], up = [rgt[1] * fwd[2] - rgt[2] * fwd[1], rgt[2] * fwd[0] - rgt[0] * fwd[2], rgt[0] * fwd[1] - rgt[1] * fwd[0]]
    cam.position.set(camW[0], camW[2], -camW[1]); cam.up.set(up[0], up[2], -up[1]); cam.lookAt(s.tx, s.tz, -s.ty)
    cam.fov = s.fov * 180 / Math.PI; cam.aspect = W / H
    if (s.sx) cam.setViewOffset(W, H, -s.sx * W, 0, W, H); else cam.clearViewOffset()
    cam.updateProjectionMatrix()
    const fog = scene.fog as InstanceType<typeof THREE.Fog>; fog.near = s.dist * 0.6; fog.far = s.dist * 3.2
    FL.forEach((st, i) => {
      const g = groups[st], fa = st === '4TH' ? 1 : 1 - s.focus
      g.position.y = (i - 7) * 18 * s.lpEx; g.visible = fa * s.lpA > 0.01
      for (const [id, m] of Object.entries(mats)) {
        if (!id.startsWith(st + '|')) continue
        const c = id.split('|')[1], si = SYS.indexOf(c)
        const sa = si >= 0 ? s.lpSys[si] : c === 'term' ? Math.max(s.lpSys[0], s.lpSys[1]) : c === 'fcu' ? s.lpSys[4] : s.lpSys[4] * 0.8
        const a = Math.min(1, s.lpA * fa * sa)
        const tr = a < 0.99; if (m.transparent !== tr) { m.transparent = tr; m.depthWrite = !tr; m.needsUpdate = true }
        m.opacity = a
      }
    })
    renderer.render(scene, cam)
  }
  return {
    load, size, render, has: (st: string) => loaded.has(st),
    clear: () => renderer.clear(),
    dispose: () => { scene.traverse(o => { const m = o as InstanceType<typeof THREE.Mesh>; m.geometry?.dispose?.() }); Object.values(mats).forEach(m => m.dispose()); renderer.dispose(); pm.dispose() },
  }
}
