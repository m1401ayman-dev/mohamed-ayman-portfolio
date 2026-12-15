/**
 * Decides, once, whether this browser should get the live WebGL scene or stay on the static poster.
 * No fragile device-sniffing (no user-agent parsing): only real, feature-detectable signals, all of which
 * degrade safely to "false" (poster) if unavailable — a browser that doesn't expose `deviceMemory` is not
 * penalized for it, but a browser that reports genuinely low memory or core count is.
 *
 * The camera framing was composed and verified for a landscape-ish frame (see 3D_ASSET_AUDIT.md and
 * V7_5_3D_QA.md): on a tall portrait viewport the same camera either clips the unit or leaves it tiny in a
 * narrow horizontal sliver. Rather than ship a second, untested portrait composition, portrait viewports
 * (ordinary phones held normally — the overwhelming majority of mobile visits) get the static poster,
 * which was composed for exactly this case and needs no camera math at all. A phone rotated to landscape,
 * or a tablet, still qualifies.
 */
export function canRunLiveScene(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.innerWidth / window.innerHeight < 1) return false

  const nav = navigator as Navigator & { deviceMemory?: number }
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) return false
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return false

  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) return false
  } catch {
    return false
  }
  return true
}
