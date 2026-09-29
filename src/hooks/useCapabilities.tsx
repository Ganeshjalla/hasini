import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface Capabilities {
  webgl: boolean
  mobile: boolean
  lowEnd: boolean
  reducedMotion: boolean
  finePointer: boolean
}

let webglCache: boolean | null = null
function detectWebGL(): boolean {
  if (webglCache !== null) return webglCache
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null
    webglCache = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglCache = false
  }
  return webglCache === true
}

function compute(): Capabilities {
  const mq = (q: string) => window.matchMedia(q).matches
  const nav = navigator as Navigator & { deviceMemory?: number }
  return {
    webgl: detectWebGL(),
    mobile: mq('(max-width: 767px)') || mq('(pointer: coarse)'),
    lowEnd: (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2,
    reducedMotion: mq('(prefers-reduced-motion: reduce)'),
    finePointer: mq('(pointer: fine)') && mq('(hover: hover)'),
  }
}

const same = (a: Capabilities, b: Capabilities) =>
  (Object.keys(a) as Array<keyof Capabilities>).every((k) => a[k] === b[k])

const Ctx = createContext<Capabilities | null>(null)

export function CapabilitiesProvider({ children }: { children: ReactNode }) {
  const [caps, setCaps] = useState<Capabilities>(compute)

  useEffect(() => {
    const update = () =>
      setCaps((prev) => {
        const next = compute()
        return same(prev, next) ? prev : next
      })
    window.addEventListener('resize', update)
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    rm.addEventListener('change', update)
    return () => {
      window.removeEventListener('resize', update)
      rm.removeEventListener('change', update)
    }
  }, [])

  return <Ctx.Provider value={caps}>{children}</Ctx.Provider>
}

export function useCapabilities(): Capabilities {
  const v = useContext(Ctx)
  if (!v) throw new Error('useCapabilities must be used inside CapabilitiesProvider')
  return v
}
