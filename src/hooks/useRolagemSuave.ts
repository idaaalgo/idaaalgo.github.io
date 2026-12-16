import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/animacao'

/** Dá inércia à rolagem do mouse e mantém o GSAP no mesmo ritmo. */
export function useRolagemSuave(movimento: boolean) {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (!movimento) return

    const lenis = new Lenis({ anchors: true, lerp: 0.09 })
    const quadro = (tempo: number) => lenis.raf(tempo * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(quadro)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(quadro)
      lenis.destroy()
    }
  }, [movimento])
}
