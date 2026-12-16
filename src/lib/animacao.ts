import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { RefObject } from 'react'
import { comMovimento } from './movimento'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)
// No celular, a barra de endereço que some e aparece não deve recalcular tudo
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText }

export const limitar = (valor: number, min = 0, max = 1) => Math.min(max, Math.max(min, valor))

/**
 * Roda `animar` quando o componente aparece e desfaz tudo quando ele sai.
 * Com as animações desligadas, a página aparece pronta e parada.
 * Seletores dentro de `animar` só enxergam o que está dentro de `escopo`.
 */
export function useAnimacao(
  escopo: RefObject<HTMLElement | null>,
  animar: (elemento: HTMLElement) => void | (() => void),
) {
  useGSAP(
    () => {
      const elemento = escopo.current
      if (!elemento || !comMovimento()) return
      return animar(elemento)
    },
    { scope: escopo },
  )
}

/** Letras que sobem uma a uma, acompanhando a rolagem. */
export function subirLetras(alvo: HTMLElement) {
  const texto = SplitText.create(alvo, { type: 'words,chars' })
  gsap.from(texto.chars, {
    yPercent: 90,
    opacity: 0,
    rotation: 9,
    stagger: 0.05,
    ease: 'power2.out',
    scrollTrigger: { trigger: alvo, start: 'top 95%', end: 'top 50%', scrub: 0.6 },
  })
}
