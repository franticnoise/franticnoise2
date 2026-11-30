import { useEffect, useRef } from "react"
import threeScript from "../vanta/three.min.js?url&no-inline"
import netScript from "../vanta/vanta.net.min.js?url&no-inline"

type Effect = { destroy: () => void }
type Vanta = {
  NET: (options: {
    el: HTMLElement
    minHeight: number
    minWidth: number
    scale: number
    scaleMobile: number
  }) => Effect | null
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Could not load background script ${src}`))
    document.head.append(script)
  })
}

let scripts: Promise<void> | undefined

export function LiveBackground() {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = container.current
    if (!el) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const vantaWindow = window as Window & { VANTA?: Vanta }
    let active = true
    let effect: Effect | null = null

    const updateMotion = async () => {
      if (motion.matches) {
        effect?.destroy()
        effect = null
        return
      }

      try {
        scripts ??= loadScript(threeScript).then(() => loadScript(netScript))
        await scripts
        if (!active || motion.matches || effect) return

        if (!vantaWindow.VANTA) throw new Error("Vanta NET did not initialize")
        effect = vantaWindow.VANTA.NET({
          el,
          minHeight: 0,
          minWidth: 0,
          scale: Math.max(1, window.devicePixelRatio),
          scaleMobile: Math.max(1, window.devicePixelRatio),
        })
      } catch (error) {
        console.warn("The live background is unavailable; using the static backdrop.", error)
      }
    }

    void updateMotion()
    motion.addEventListener("change", updateMotion)
    return () => {
      active = false
      motion.removeEventListener("change", updateMotion)
      effect?.destroy()
    }
  }, [])

  return <div ref={container} className="live-background" aria-hidden="true" />
}
