import { useRef, type FocusEvent } from 'react'
import foto from '../assets/eduardo.webp'
import { pessoa } from '../data/conteudo'
import { gsap, useAnimacao } from '../lib/animacao'
import estilos from './Abertura.module.css'
import { LetrasElasticas } from './LetrasElasticas'
import { SemQuebra } from './SemQuebra'

// A página cobre a abertura. Quem volta pelo teclado precisa que ela desça de novo
const mostrar = (evento: FocusEvent) => {
  if (evento.target.matches(':focus-visible')) window.scrollTo({ top: 0, behavior: 'instant' })
}

export function Abertura() {
  const secao = useRef<HTMLElement>(null)

  useAnimacao(secao, (el) => {
    gsap.from('[data-foto]', { yPercent: 18, opacity: 0, duration: 1.3, ease: 'power3.out' })
    gsap.from('[data-texto] > *', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      delay: 0.45,
    })

    // Ao rolar, cada plano anda em uma velocidade
    gsap
      .timeline({
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top top',
          end: () => `+=${window.innerHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'none' },
      })
      .to('[data-plano="foto"]', { scale: 1.16, yPercent: -7 }, 0)
      .to('[data-plano="nome"]', { y: () => -window.innerHeight * 0.34 }, 0)
      .to('[data-plano="texto"]', { y: () => -window.innerHeight * 0.1, opacity: 0, duration: 0.25 }, 0)
  })

  return (
    <section ref={secao} className={estilos.secao} onFocus={mostrar}>
      <div className={estilos.planoTexto} data-plano="texto">
        <div className={estilos.texto} data-texto>
          <p className={estilos.cargo}>
            <SemQuebra texto={pessoa.cargo} />
          </p>
          <p className={estilos.frase}>{pessoa.frase}</p>
        </div>
        <div className={estilos.acoes} data-texto>
          <a className={estilos.principal} href="#projetos">
            Ver projetos
          </a>
          <a className={estilos.secundaria} href="#contato">
            Falar comigo
          </a>
        </div>
      </div>

      <div className={estilos.planoFoto} data-plano="foto">
        <img
          data-foto
          src={foto}
          width="800"
          height="1022"
          alt="Eduardo Idalgo, de terno e óculos, sorrindo"
        />
      </div>

      <div className={estilos.planoNome} data-plano="nome">
        <LetrasElasticas nivel="h1" palavras={[pessoa.nome, pessoa.sobrenome]} className={estilos.nome} />
      </div>
    </section>
  )
}
