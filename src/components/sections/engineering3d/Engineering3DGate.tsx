'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useNearViewport } from '@/lib/useNearViewport'
import { canRunLiveScene } from '@/lib/webglSupport'

gsap.registerPlugin(ScrollTrigger)

type EngineHandle = {
  ready: Promise<void>
  pause: () => void
  resume: () => void
  dispose: () => void
}

/**
 * Decides once whether this visit gets the live scene, and if so, mounts it — but only once the section is
 * near the viewport (`useNearViewport`, the same gate the rest of the homepage's below-the-fold sections
 * use). `three`, the GLTF loader and both GLBs are fetched by the dynamic `import()` below, not before.
 *
 * The poster image and every piece of real information live in the server-rendered parent
 * (`Engineering3D.tsx`) and are always in the DOM; this component only ever adds a `<canvas>` on top of
 * them, fading it in once the engine's first frame is ready, and staying on the poster (never mounting a
 * canvas at all) if the capability check fails, the WebGL context is lost, or the scene fails to load.
 *
 * The section's PIN is registered here, eagerly, on mount — deliberately not gated behind `near` or the
 * dynamic import below, and this is not how it always worked. It used to be created inside `bimEngine.ts`,
 * only once all three GLBs had finished loading, at whatever moment the network happened to resolve.
 * Measured directly: creating a new pinned ScrollTrigger while Selected Projects (the section right before
 * this one, and the only section on the site with a scroll-`snap` configuration) is actively engaged makes
 * GSAP's global refresh re-evaluate that snap mid-engagement, and it can settle on a different project than
 * the one already showing — a real, unrequested scroll drift with no scroll input, which is exactly what
 * "the site keeps moving after I stop scrolling" describes. `gsap`/`ScrollTrigger` are already part of the
 * initial bundle regardless (the Hero/Capital Med scene needs them immediately), so registering an empty
 * pin here — geometry only, nothing rendered inside it depends on this — costs nothing extra and happens
 * long before a visitor could plausibly still be scrolling through Projects. The heavy part (Three.js, the
 * GLBs, the state-machine trigger that actually reads progress) stays exactly as lazy as before.
 */
export function Engineering3DGate() {
  const [ref, near] = useNearViewport<HTMLDivElement>('180% 0px 180% 0px')
  const [live, setLive] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<EngineHandle | null>(null)

  useEffect(() => {
    const section = document.getElementById('bim-engineering')
    const stage = document.getElementById('bim-stage')
    if (!section || !stage) return
    const pin = ScrollTrigger.create({ trigger: section, start: 'top top', end: '+=130%', pin: stage, anticipatePin: 1, invalidateOnRefresh: true })
    return () => pin.kill()
  }, [])

  useEffect(() => {
    if (!near) return
    if (!canRunLiveScene()) return
    const canvas = canvasRef.current
    const section = ref.current
    if (!canvas || !section) return

    let cancelled = false
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches

    const onContextLost = (event: Event) => {
      event.preventDefault()
      setLive(false)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)

    import('./bimEngine')
      .then(({ setupBimScene }) => {
        if (cancelled) return null
        const engine = setupBimScene(canvas, isCoarsePointer)
        engineRef.current = engine
        return engine.ready
      })
      .then((result) => { if (!cancelled && result !== null) setLive(true) })
      .catch((err) => { console.error('[bim-engineering] scene failed to start', err) })

    // The render pipeline is demand-only already (see bimEngine.ts); these two just make sure nothing keeps
    // asking for a frame once the tab is hidden or the section has scrolled far away.
    const onVisibility = () => { if (document.hidden) engineRef.current?.pause(); else engineRef.current?.resume() }
    document.addEventListener('visibilitychange', onVisibility)
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) engineRef.current?.resume()
      else engineRef.current?.pause()
    }, { rootMargin: '100% 0px 100% 0px' })
    io.observe(section)

    return () => {
      cancelled = true
      canvas.removeEventListener('webglcontextlost', onContextLost)
      document.removeEventListener('visibilitychange', onVisibility)
      io.disconnect()
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [near, ref])

  return (
    <div ref={ref} className="absolute inset-0 z-[3]">
      <canvas
        ref={canvasRef}
        aria-label="A coordinated 3D view of supply, return and exhaust HVAC ductwork modeled in Revit"
        className="absolute inset-0 h-full w-full transition-opacity duration-700"
        style={{ opacity: live ? 1 : 0 }}
      />
    </div>
  )
}
