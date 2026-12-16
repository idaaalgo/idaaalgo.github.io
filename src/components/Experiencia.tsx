import { useRef } from 'react'
import { experiencias } from '../data/conteudo'
import { gsap, SplitText, subirLetras, useAnimacao } from '../lib/animacao'
import { useMidia } from '../hooks/useMidia'
import { comMovimento } from '../lib/movimento'
import estilos from './Experiencia.module.css'
import { SemQuebra } from './SemQuebra'

export function Experiencia() {
  const secao = useRef<HTMLElement>(null)
  const telaBaixa = useMidia('(max-height: 620px)')
  const estatica = telaBaixa || !comMovimento()

  useAnimacao(secao, (el) => {
    subirLetras(el.querySelector('h2')!)

    const cartoes = [...el.querySelectorAll<HTMLElement>('[data-cartao]')]
    cartoes.forEach((cartao, i) => {
      const nome = SplitText.create(cartao.querySelector('h3')!, { type: 'chars' })
      gsap.from(nome.chars, {
        yPercent: 120,
        rotation: 14,
        opacity: 0,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: cartao, start: 'top 75%', end: 'top 5%', scrub: 0.5 },
      })
      gsap.from(cartao.querySelectorAll('[data-detalhe]'), {
        y: 70,
        opacity: 0,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: cartao, start: 'top 45%', end: 'top top', scrub: 0.5 },
      })

      // O cartão de trás recua enquanto o próximo passa por cima
      const proximo = cartoes[i + 1]
      if (proximo) {
        gsap.fromTo(cartao.firstElementChild, { filter: 'brightness(1)' }, {
          scale: 0.9,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: { trigger: proximo, start: 'top bottom', end: 'top top', scrub: true },
        })
      }
    })
  })

  return (
    <section ref={secao} id="experiencia" className={`${estilos.secao} ${estatica ? estilos.estatica : ''}`}>
      <h2 className={estilos.titulo}>Experiência</h2>
      {experiencias.map((exp) => (
        <div key={exp.empresa} className={estilos.cartao} data-cartao>
          <article className={estilos.conteudo}>
            <div className={estilos.topo} data-detalhe>
              <p>{exp.periodo}</p>
              <p>{exp.local}</p>
            </div>
            <h3 className={estilos.empresa}>{exp.empresa}</h3>
            <div className={estilos.base}>
              <p className={estilos.cargo} data-detalhe>
                <SemQuebra texto={exp.cargo} />
              </p>
              <ul className={estilos.atividades}>
                {exp.atividades.map((atividade) => (
                  <li key={atividade} data-detalhe>
                    {atividade}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      ))}
    </section>
  )
}
