import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MODEL_URLS = {
  supply: '/models/supply-web.glb',
  return: '/models/return-web.glb',
  exhaust: '/models/exhaust-web.glb',
} as const
type SystemKey = keyof typeof MODEL_URLS

// Deliberately visible even at rest — not just technically nonzero. The very first version of these used
// 0.1/0.5, values chosen on-screen in this sandbox where a bright, saturated color over a dark background
// still reads clearly even very faint. On real hardware, tested directly: a visitor scrolling into this
// section at normal speed did not perceive a "ghosted" system at all, describing it as empty space rather
// than something dim — not a loading delay (a separate, real issue already fixed via
// `renderer.compileAsync` below), but this system genuinely being too close to invisible to register on a
// real display before its own reveal arrives. Raised so every system unmistakably reads as present, at
// every stage, from the very first frame.
const GHOST_OPACITY = 0.3
const QUIET_OPACITY = 0.58

const STATES: { key: string; title: string; note: string; opacity: Partial<Record<SystemKey, number>> }[] = [
  { key: 'context', title: '', note: '', opacity: { supply: GHOST_OPACITY, return: GHOST_OPACITY, exhaust: GHOST_OPACITY } },
  { key: 'supply', title: 'Supply Air', note: 'Air distribution network', opacity: { supply: 1, return: GHOST_OPACITY, exhaust: GHOST_OPACITY } },
  { key: 'return', title: 'Return Air', note: 'Conditioned air recovery', opacity: { supply: QUIET_OPACITY, return: 1, exhaust: GHOST_OPACITY } },
  { key: 'exhaust', title: 'Exhaust Air', note: 'Ventilation extract', opacity: { supply: QUIET_OPACITY, return: QUIET_OPACITY, exhaust: 1 } },
  { key: 'coordinated', title: 'Coordinated Model', note: 'Supply · Return · Exhaust', opacity: { supply: 1, return: 1, exhaust: 1 } },
]
// Fractions of the pinned scroll distance at which each state begins (context starts at 0, coordinated
// holds from 0.8 to the end — the longest hold, matching "let the visitor actually inspect the model").
const THRESHOLDS = [0, 0.2, 0.42, 0.62, 0.8]

/**
 * The whole Three.js scene, its state machine, and every browser API hookup for the coordinated BIM
 * scene — split into its own module (like the site's other `motion/*.ts` files) so `three`, the GLTF
 * loader and the three optimized models are fetched only once `useNearViewport` fires.
 *
 * Motion philosophy, deliberately different from V7.5's continuous scrub: this pass's brief was explicit
 * that the previous scene "felt heavy," so every system reveal here is a short (0.5s), ONE-TIME tween
 * fired by crossing a scroll threshold, not a value continuously interpolated from scroll position on
 * every pixel. The camera moves exactly once (a single settle into the final framing, timed with the
 * "Coordinated Model" state) — "one dominant movement at a time," never simultaneous with a system
 * reveal. No exploded view: each system is already one merged mesh (see BIM_GLTF_OPTIMIZATION.md), so
 * there is nothing meaningful to explode; the story is systems fitting together, not parts flying apart.
 *
 * The pin's own ScrollTrigger is created SYNCHRONOUSLY, before any GLB is fetched — this was not the
 * original structure. It used to be created only once all three models finished loading, inside the
 * async `.then()` below, at whatever moment the network happened to resolve. That meant the pin — and
 * the page-wide ScrollTrigger refresh GSAP performs whenever a new pinned trigger is created — could
 * land at literally any scroll position, including squarely inside Selected Projects' own active pin.
 * Measured directly (not assumed): landing there produced a real, unrequested ~225px scroll drift with
 * zero scroll input, over several hundred milliseconds, right as the new trigger settled in — precisely
 * the "site keeps moving after I stop scrolling" complaint. Creating the pin immediately, tied to the
 * same near-viewport signal that starts the asset fetch rather than to whenever the fetch happens to
 * finish, makes that moment predictable and early — well before a visitor is still actively engaged with
 * Selected Projects' own pin in ordinary use — and removes the network-timing variable entirely. The
 * progress-watcher trigger is created at the same time; its callback simply does nothing until the
 * models have actually loaded (`systems` is populated).
 */
export function setupBimScene(canvas: HTMLCanvasElement, isCoarsePointer: boolean) {
  const section = document.getElementById('bim-engineering')
  const stage = document.getElementById('bim-stage')
  const titleEl = document.getElementById('bim-label-title')
  const noteEl = document.getElementById('bim-label-note')
  const legendEls: Partial<Record<SystemKey, HTMLElement>> = {
    supply: document.getElementById('bim-legend-supply') ?? undefined,
    return: document.getElementById('bim-legend-return') ?? undefined,
    exhaust: document.getElementById('bim-legend-exhaust') ?? undefined,
  }

  if (!section || !stage) {
    return { ready: Promise.resolve(), pause() {}, resume() {}, dispose() {} }
  }

  let disposed = false
  let paused = false
  let renderQueued = false

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.02

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#0f1e2b')
  scene.fog = new THREE.Fog(0x0f1e2b, 5, 14)

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100)

  scene.add(new THREE.AmbientLight(0x8fa5c0, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 2.0)
  key.position.set(3, 5, 4)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x7ea2f5, 1.1)
  rim.position.set(-4, 2, -3)
  scene.add(rim)

  // Position A (held through Context/Supply/Return/Exhaust) and Position B (the single, one-time settle
  // into the final "Coordinated Model" framing — the one dominant camera move). These were originally two
  // distinct angles, then collapsed to one identical position while a rendering mystery was investigated
  // (a below-blank scene at Position A that turned out to be unrelated to the camera entirely — see
  // `setupBimScene`'s own history in version control). The real cause (WebGL shader-compile time on first
  // use, fixed via `renderer.compileAsync` below) has since been found and confirmed fixed on real
  // hardware, so the two distinct positions — verified independently against the corrected horizontal
  // orientation — are restored.
  const posA = new THREE.Vector3(1.11, 1.84, 2.38), lookA = new THREE.Vector3(0, 0, 0)
  const posB = new THREE.Vector3(0.92, 2.61, 1.98), lookB = new THREE.Vector3(0, 0, 0)
  camera.position.copy(posA)
  camera.lookAt(lookA)

  function resize() {
    const w = canvas.clientWidth || 1
    const h = canvas.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    requestRender()
  }

  function requestRender() {
    if (renderQueued || disposed || paused) return
    renderQueued = true
    requestAnimationFrame(() => {
      renderQueued = false
      if (!disposed && !paused) renderer.render(scene, camera)
    })
  }

  let systems: Record<SystemKey, { object: THREE.Object3D; material: THREE.MeshStandardMaterial; restZ: number }> | null = null
  let currentIndex = 0
  // Each system drops into place — a quick, snappy fall from just above its resting position, eased with
  // a slight settle — EVERY time it becomes the featured system, forward or backward, not just the first
  // time ever. This used to be a one-time-only effect (a `hasDropped` flag disabled it on repeat visits),
  // on the assumption that repeating it would feel like the same flourish replaying annoyingly. Tested
  // directly: it reads the opposite way. Scrolling back up past a state and back down to it with no
  // re-entrance motion at all felt broken, not restrained — the site directly asked for is a scroll UP
  // to leave a state and a scroll DOWN to make its arrival happen again, exactly like the first time. So
  // this now fires on every transition into "featured," with no memory of whether it has happened before.
  // Local Z is the axis that reads as "up" on screen after the -90° rotation applied above (world_y =
  // local_z), so raising a system is a local `position.z` increase, not a `position.y` one.
  const DROP_OFFSET = 18
  const setLabel = (title: string, note: string) => { if (titleEl) titleEl.textContent = title; if (noteEl) noteEl.textContent = note }
  const setLegend = (opacity: Partial<Record<SystemKey, number>>) => {
    for (const k of Object.keys(legendEls) as SystemKey[]) {
      const el = legendEls[k]
      if (el) el.style.opacity = String((opacity[k] ?? GHOST_OPACITY) >= 1 ? 1 : 0.4)
    }
  }

  const tweens: gsap.core.Tween[] = []

  function goToState(index: number, cameraSettle: boolean) {
    const previous = STATES[currentIndex]
    currentIndex = index
    const state = STATES[index]
    const tl = gsap.timeline({ onUpdate: requestRender })
    if (systems) {
      for (const k of Object.keys(systems) as SystemKey[]) {
        const target = state.opacity[k] ?? GHOST_OPACITY
        const wasActive = (previous.opacity[k] ?? GHOST_OPACITY) >= 1
        const sys = systems[k]
        if (target >= 1 && !wasActive) {
          // Entrance: raise it above its resting spot (instantly, before the tween starts — this system
          // has been at ghost/quiet opacity up to now, so the jump itself is never seen), then let it fall
          // back into place as its own dominant motion while the opacity comes up with it.
          sys.object.position.z = sys.restZ + DROP_OFFSET
          tl.to(sys.object.position, { z: sys.restZ, duration: 0.6, ease: 'back.out(1.4)' }, 0)
          tl.to(sys.material, { opacity: target, duration: 0.45, ease: 'power2.out' }, 0)
        } else {
          tl.to(sys.material, { opacity: target, duration: 0.5, ease: 'power2.out' }, 0)
        }
      }
    }
    const visible = titleEl?.style.visibility !== 'hidden' && !!titleEl?.textContent
    if (visible) tl.to([titleEl, noteEl], { autoAlpha: 0, y: 6, duration: 0.15 }, 0)
    tl.call(() => { setLabel(state.title, state.note); setLegend(state.opacity) }, [], 0.15)
    if (state.title) tl.fromTo([titleEl, noteEl], { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.18)
    // One dominant movement at a time: the camera only ever moves during a state transition, and always
    // resolves to exactly one of two fixed positions, so scrolling backward from "Coordinated" correctly
    // eases the camera back to Position A, not just forward.
    const targetPos = cameraSettle ? posB : posA
    const targetLook = cameraSettle ? lookB : lookA
    tl.to(camera.position, { x: targetPos.x, y: targetPos.y, z: targetPos.z, duration: index === 0 ? 0.01 : 0.9, ease: 'power2.inOut', onUpdate: () => camera.lookAt(targetLook) }, index === 0 ? 0 : 0.1)
    tweens.push(tl as unknown as gsap.core.Tween)
  }

  // The pin's own ScrollTrigger is registered eagerly by Engineering3DGate.tsx, on mount, well before this
  // module is even fetched — see that file's doc comment for why (a real, measured scroll drift caused by
  // creating a new pin while Selected Projects' scroll-snap is engaged). This trigger only ever watches
  // progress; it does not pin anything itself, so creating it here — later, once assets are ready — does
  // not carry the same risk.
  const triggers: ScrollTrigger[] = []
  triggers.push(ScrollTrigger.create({
    trigger: section, start: 'top top', end: '+=130%',
    onUpdate: (self) => {
      if (!systems) return
      const p = self.progress
      let target = 0
      for (let i = THRESHOLDS.length - 1; i >= 0; i--) { if (p >= THRESHOLDS[i]) { target = i; break } }
      if (target !== currentIndex) goToState(target, target === STATES.length - 1)
    },
  }))

  const loader = new GLTFLoader()
  const load = (url: string) => new Promise<THREE.Object3D>((resolve, reject) => {
    loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject)
  })

  let ro: ResizeObserver | null = null

  const ready = Promise.all([load(MODEL_URLS.supply), load(MODEL_URLS.return), load(MODEL_URLS.exhaust)]).then(async ([supplyScene, returnScene, exhaustScene]) => {
    if (disposed) return

    // All three systems are already in one shared building coordinate space (proven in
    // BIM_3D_ASSET_AUDIT.md) — no per-system offset is applied, only one shared centering/scale so the
    // combined group sits on screen. Recenter in unscaled local space on the inner group, scale only the
    // outer wrapper: putting a position and a scale on the very same node, in the wrong order, silently
    // moves everything outside the camera frustum (documented the hard way in the audit).
    systems = {
      supply: { object: supplyScene, material: materialOf(supplyScene), restZ: supplyScene.position.z },
      return: { object: returnScene, material: materialOf(returnScene), restZ: returnScene.position.z },
      exhaust: { object: exhaustScene, material: materialOf(exhaustScene), restZ: exhaustScene.position.z },
    }
    const group = new THREE.Group()
    group.add(supplyScene, returnScene, exhaustScene)
    // The source data's own "up" axis (Revit/CAD convention) is not Three.js's — confirmed by the real
    // measured bounding box in BIM_3D_ASSET_AUDIT.md: the true vertical extent (floor-to-ceiling) is only
    // ~6 units, while the two horizontal (plan) extents are ~57 and ~47 units. Three.js treats Y as "up"
    // for camera/lighting purposes regardless of what the data means, so left as supplied, one of the
    // large horizontal-plan directions was being read as vertical — the model stood up like a tower
    // instead of lying flat like the ceiling-void distribution system it actually is. This is the standard
    // Z-up (source) to Y-up (Three.js) correction, applied once, before measuring the box below so the
    // centering reflects the corrected orientation.
    group.rotation.x = -Math.PI / 2
    const box = new THREE.Box3().setFromObject(group)
    const size = new THREE.Vector3(); box.getSize(size)
    const center = new THREE.Vector3(); box.getCenter(center)
    group.position.sub(center)
    const wrapper = new THREE.Group()
    wrapper.add(group)
    wrapper.scale.setScalar(1.7 / Math.max(size.x, size.y, size.z))
    scene.add(wrapper)

    for (const s of Object.values(systems)) {
      s.material.transparent = true
      s.material.opacity = GHOST_OPACITY
      s.object.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh) m.frustumCulled = false })
      // false, not true: with three systems occupying overlapping 3D space (by design — see
      // BIM_3D_ASSET_AUDIT.md) and each rendered as a transparent material, `depthWrite: true` lets
      // whichever system happens to render first write to the depth buffer and fully occlude the ones
      // behind it — even at 10% opacity. That made the "ghosted" systems disappear entirely depending on
      // camera angle, since occlusion depended on which system was nearer the camera, not on how visible
      // it should have looked. Confirmed directly: the combined bounding box was correctly centered and
      // scaled (measured via a temporary debug hook), so the missing geometry was never a positioning bug.
      s.material.depthWrite = false
    }

    // Pre-compile every shader/program this scene will need, for the CURRENT camera, before ever showing
    // the canvas — not after. Measured directly on real hardware (not assumed): the very first time this
    // scene is asked to render, compiling its shaders can take several seconds, during which nothing
    // appears — a real, sustained blank window, not a quick flicker. Awaiting this here means the `ready`
    // promise below (which the caller uses to decide when to fade the canvas in over the poster) does not
    // resolve until compilation is actually done, so the poster stays visible for that whole window
    // instead of an empty canvas replacing it early.
    await renderer.compileAsync(scene, camera)
    if (disposed) return

    requestRender()
    // Apply whatever state the scroll position already corresponds to right now (the visitor may have
    // scrolled some way into the section while the models were still loading), not always state 0.
    const trigger = triggers[0]
    const p = trigger ? trigger.progress : 0
    let initial = 0
    for (let i = THRESHOLDS.length - 1; i >= 0; i--) { if (p >= THRESHOLDS[i]) { initial = i; break } }
    goToState(initial, initial === STATES.length - 1)

    ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
  }).catch((err) => {
    console.error('[bim-engineering] failed to load a model', err)
    throw err
  })

  return {
    ready,
    pause() { paused = true },
    resume() { paused = false; requestRender() },
    dispose() {
      disposed = true
      tweens.forEach((t) => t.kill())
      triggers.forEach((t) => t.kill())
      ro?.disconnect()
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        mesh.geometry?.dispose?.()
        const mat = mesh.material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else mat?.dispose?.()
      })
      renderer.dispose()
    },
  }
}

function materialOf(obj: THREE.Object3D): THREE.MeshStandardMaterial {
  let found: THREE.MeshStandardMaterial | null = null
  obj.traverse((c) => {
    const mesh = c as THREE.Mesh
    if (mesh.isMesh && !found) found = mesh.material as THREE.MeshStandardMaterial
  })
  if (!found) throw new Error('system model has no mesh')
  return found
}
