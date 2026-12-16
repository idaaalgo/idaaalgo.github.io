import { useRef } from 'react'
import { sobre } from '../data/conteudo'
import { gsap, SplitText, useAnimacao } from '../lib/animacao'
import estilos from './Sobre.module.css'

// Cada frase ocupa a tela sozinha e dá lugar à próxima
const frases = sobre.flatMap((paragrafo) => paragrafo.split(/(?<=\.) /))

export function Sobre() {
  const secao = useRef<HTMLElement>(null)

  useAnimacao(secao, (el) => {
    const linha = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 45%', end: 'bottom bottom', scrub: 0.5 },
    })

    el.querySelectorAll('p').forEach((frase, i) => {
      const { words } = SplitText.create(frase, { type: 'words', aria: 'none' })
      linha.fromTo(
        words,
        { '--aceso': 0, opacity: 0, yPercent: 80, rotation: 5 },
        {
          '--aceso': 1,
          opacity: 1,
          yPercent: 0,
          rotation: 0,
          duration: 0.4,
          ease: 'power2.out',
          stagger: { amount: 0.6 },
        },
        i === 0 ? 0 : '>-0.15',
      )
      // Pausa para ler; a última frase fica até a seção sair da tela
      linha.to({}, { duration: 0.7 })
      if (i < frases.length - 1) {
        linha.to(words, {
          opacity: 0,
          yPercent: -80,
          duration: 0.3,
          ease: 'power2.in',
          stagger: { amount: 0.25 },
        })
      }
    })
  })

  return (
    <section ref={secao} id="sobre" className={estilos.secao}>
      <div className={estilos.palco}>
        <h2 className="so-leitor">Sobre mim</h2>
        {frases.map((frase) => (
          <p key={frase}>{frase}</p>
        ))}
      </div>
    </section>
  )
}
