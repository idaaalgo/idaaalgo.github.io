import { useRef } from 'react'
import { formacao, idiomas } from '../data/conteudo'
import { gsap, subirLetras, useAnimacao } from '../lib/animacao'
import estilos from './Formacao.module.css'

export function Formacao() {
  const secao = useRef<HTMLElement>(null)

  useAnimacao(secao, (el) => {
    el.querySelectorAll<HTMLElement>('[data-coluna]').forEach((coluna) => {
      subirLetras(coluna.querySelector('h2')!)
      gsap.from(coluna.querySelectorAll('p, dl > div'), {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: { trigger: coluna, start: 'top 85%', end: 'top 40%', scrub: 0.5 },
      })
    })
  })

  return (
    <section ref={secao} id="formacao" className={estilos.secao}>
      <div className={estilos.grade}>
        <div data-coluna>
          <h2>Formação</h2>
          <p className={estilos.principal}>{formacao.curso}</p>
          <p>{formacao.instituicao}</p>
          <p>{formacao.periodo}</p>
          <p className={estilos.suave}>{formacao.observacao}</p>
        </div>
        <div data-coluna>
          <h2>Idiomas</h2>
          <dl>
            {idiomas.map((idioma) => (
              <div key={idioma.nome} className={estilos.idioma}>
                <dt>{idioma.nome}</dt>
                <dd>{idioma.nivel}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
