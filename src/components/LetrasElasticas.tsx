import { useRef } from 'react'
import { gsap, limitar, useAnimacao } from '../lib/animacao'
import estilos from './LetrasElasticas.module.css'

const REPOUSO = 110 // largura normal da letra, em % (a fonte vai de 75 a 125)

type Props = {
  palavras: string[]
  nivel: 'h1' | 'h2'
  className?: string
}

/** Título cujas letras alargam perto do mouse e estreitam longe dele. */
export function LetrasElasticas({ palavras, nivel: Titulo, className = '' }: Props) {
  const titulo = useRef<HTMLHeadingElement>(null)

  useAnimacao(titulo, (el) => {
    const letras = [...el.querySelectorAll<HTMLElement>('[data-letra]')]
    const larguras = letras.map(() => 75)
    const secao = el.closest<HTMLElement>('section, footer')
    let mouse: number | null = null

    gsap.from(letras, {
      yPercent: 115,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.04,
      scrollTrigger: { trigger: el, start: 'top bottom' },
    })

    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType === 'mouse') mouse = evento.clientX
    }
    const aoSair = () => {
      mouse = null
    }

    const quadro = () => {
      const area = el.getBoundingClientRect()
      if (area.bottom < 0 || area.top > window.innerHeight) return
      const x = mouse
      // Lê todas as posições antes de escrever, para o navegador calcular uma vez só
      const alvos = letras.map((letra) => {
        if (x === null) return REPOUSO
        const r = letra.getBoundingClientRect()
        const perto = 1 - limitar(Math.abs(r.left + r.width / 2 - x) / (area.width * 0.35))
        return 84 + perto * 41
      })
      letras.forEach((letra, i) => {
        if (Math.abs(alvos[i] - larguras[i]) < 0.1) return
        larguras[i] += (alvos[i] - larguras[i]) * 0.1
        letra.style.fontStretch = `${larguras[i].toFixed(1)}%`
      })
    }

    secao?.addEventListener('pointermove', aoMover)
    secao?.addEventListener('pointerleave', aoSair)
    gsap.ticker.add(quadro)
    return () => {
      secao?.removeEventListener('pointermove', aoMover)
      secao?.removeEventListener('pointerleave', aoSair)
      gsap.ticker.remove(quadro)
      letras.forEach((letra) => letra.style.removeProperty('font-stretch'))
    }
  })

  return (
    <Titulo ref={titulo} className={`${estilos.titulo} ${className}`} aria-label={palavras.join(' ')}>
      {palavras.map((palavra) => (
        <span key={palavra} className={estilos.palavra} aria-hidden="true">
          {[...palavra].map((letra, i) => (
            <span key={i} data-letra>
              {letra}
            </span>
          ))}
        </span>
      ))}
    </Titulo>
  )
}
