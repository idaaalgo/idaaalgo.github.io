import { useRef, type FocusEvent } from 'react'
import { projetos, rotasScreenMatch, type Projeto } from '../data/conteudo'
import { gsap, useAnimacao } from '../lib/animacao'
import estilos from './Projetos.module.css'

function Rotas() {
  return (
    <ul className={estilos.rotas}>
      {rotasScreenMatch.map((rota) => (
        <li key={rota.metodo} data-rota>
          <code>{rota.metodo}</code>
          <code>{rota.caminho}</code>
          <span>{rota.acao}</span>
        </li>
      ))}
    </ul>
  )
}

function Temas() {
  return (
    <div className={estilos.temas} data-temas aria-hidden="true">
      <div className={estilos.claro}>
        <span>Claro</span>
      </div>
      <div className={estilos.escuro}>
        <span>Escuro</span>
      </div>
    </div>
  )
}

function Painel({ projeto }: { projeto: Projeto }) {
  return (
    <div className={estilos.moldura} data-moldura>
      <article className={estilos.painel} data-painel>
        <div className={estilos.info}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
          <ul className={estilos.tecnologias}>
            {projeto.tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>
          {projeto.link && (
            <a href={projeto.link} target="_blank" rel="noopener">
              Ver código no GitHub
            </a>
          )}
        </div>
        <div className={estilos.visual}>{projeto.visual === 'rotas' ? <Rotas /> : <Temas />}</div>
      </article>
    </div>
  )
}

// Um painel pode estar coberto pelo seguinte. Quem chega pelo teclado precisa vê-lo inteiro
const mostrar = (evento: FocusEvent) => {
  const moldura = evento.target.closest<HTMLElement>('[data-moldura]')
  const lista = moldura?.parentElement
  if (!moldura || !lista || !evento.target.matches(':focus-visible')) return
  const estilo = getComputedStyle(moldura)
  if (estilo.position !== 'sticky') return

  const espaco = parseFloat(getComputedStyle(lista).rowGap)
  let topo = lista.getBoundingClientRect().top + window.scrollY
  for (const anterior of lista.children) {
    if (anterior === moldura) break
    topo += (anterior as HTMLElement).offsetHeight + espaco
  }
  window.scrollTo({ top: topo - parseFloat(estilo.top), behavior: 'instant' })
}

export function Projetos() {
  const secao = useRef<HTMLElement>(null)

  useAnimacao(secao, (el) => {
    const palavra = el.querySelector<HTMLElement>('h2')!
    gsap.fromTo(
      palavra,
      { x: () => window.innerWidth * 0.5 },
      {
        x: () => window.innerWidth * 0.95 - palavra.offsetWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: palavra,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      },
    )

    // Os painéis chegam deitados e se levantam. A moldura, parada, serve de referência
    const molduras = [...el.querySelectorAll<HTMLElement>('[data-moldura]')]
    molduras.forEach((moldura, i) => {
      gsap.from(moldura.querySelector('[data-painel]'), {
        rotateX: -42,
        scale: 0.78,
        y: 120,
        transformPerspective: 1300,
        transformOrigin: '50% 0%',
        ease: 'power1.out',
        scrollTrigger: { trigger: moldura, start: 'top bottom', end: 'top 22%', scrub: 0.5 },
      })

      // Onde os painéis se sobrepõem, o de trás recua e escurece
      const proxima = molduras[i + 1]
      if (proxima && getComputedStyle(moldura).position === 'sticky') {
        gsap.fromTo(
          moldura,
          { filter: 'brightness(1)' },
          {
            scale: 0.9,
            filter: 'brightness(0.5)',
            ease: 'none',
            scrollTrigger: { trigger: proxima, start: 'top 90%', end: 'top 20%', scrub: true },
          },
        )
      }

      const rotas = moldura.querySelectorAll('[data-rota]')
      if (rotas.length) {
        gsap.from(rotas, {
          xPercent: 70,
          opacity: 0,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: moldura, start: 'top 60%', end: 'top 8%', scrub: 0.5 },
        })
      }

      const temas = moldura.querySelector('[data-temas]')
      if (temas) {
        gsap.fromTo(
          temas,
          { '--corte': '100%' },
          {
            '--corte': '50%',
            ease: 'none',
            scrollTrigger: { trigger: moldura, start: 'top 65%', end: 'top 12%', scrub: 0.5 },
          },
        )
      }
    })
  })

  return (
    <section ref={secao} id="projetos" className={estilos.secao} onFocus={mostrar}>
      <h2 className="gigante">Projetos</h2>
      <div className={estilos.lista}>
        {projetos.map((projeto) => (
          <Painel key={projeto.nome} projeto={projeto} />
        ))}
      </div>
    </section>
  )
}
