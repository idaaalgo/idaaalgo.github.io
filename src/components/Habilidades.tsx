import { useRef, useState, type CSSProperties } from 'react'
import { camadas } from '../data/conteudo'
import { gsap, limitar, ScrollTrigger, useAnimacao } from '../lib/animacao'
import { useMidia } from '../hooks/useMidia'
import { comMovimento } from '../lib/movimento'
import estilos from './Habilidades.module.css'

// Trechos da rolagem, de 0 (topo da cena) a 1 (fim da cena)
const FIM_MONTAGEM = 0.2
const FIM_ABERTURA = 0.34
const DURACAO_CAMADA = 0.155

const suavizar = (t: number) => t * t * (3 - 2 * t)

export function Habilidades() {
  const cena = useRef<HTMLElement>(null)
  // -1 = nenhuma camada em destaque
  const [ativa, setAtiva] = useState(-1)
  const telaBaixa = useMidia('(max-height: 500px)')
  const estatica = telaBaixa || !comMovimento()

  useAnimacao(cena, (el) => {
    // As placas chegam espalhadas, se encaixam e depois se abrem, sempre girando
    const atualizar = (p: number) => {
      const montagem = 4 * (1 - suavizar(limitar(p / FIM_MONTAGEM)))
      const abertura = suavizar(limitar((p - FIM_MONTAGEM) / (FIM_ABERTURA - FIM_MONTAGEM)))
      el.style.setProperty('--abrir', (montagem + abertura).toFixed(4))
      el.style.setProperty('--giro', `${(12 + p * 64).toFixed(2)}deg`)
      setAtiva(
        p < FIM_ABERTURA
          ? -1
          : Math.min(camadas.length - 1, Math.floor((p - FIM_ABERTURA) / DURACAO_CAMADA)),
      )
    }
    atualizar(0)
    ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (st) => atualizar(st.progress),
      onRefresh: (st) => atualizar(st.progress),
    })

    const palavra = el.querySelector<HTMLElement>('h2')!
    gsap.fromTo(
      palavra,
      { x: () => window.innerWidth * 0.75 },
      {
        x: () => -palavra.offsetWidth * 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: () => `top+=${(el.offsetHeight - window.innerHeight) * FIM_ABERTURA} top`,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      },
    )
  })

  return (
    <section ref={cena} id="habilidades" className={`${estilos.cena} ${estatica ? estilos.estatica : ''}`}>
      <div className={estilos.palco}>
        <h2 className={`gigante ${estilos.palavra}`}>Habilidades</h2>

        <div className={estilos.sistema} aria-hidden="true">
          <div className={estilos.pilha}>
            {camadas.map((camada, i) => (
              <div
                key={camada.titulo}
                className={estilos.placa}
                data-ativa={ativa === i}
                style={{ '--i': i } as CSSProperties}
              >
                <div className={estilos.topo} data-desenho={i} />
              </div>
            ))}
          </div>
        </div>

        <div className={estilos.legendas}>
          {camadas.map((camada, i) => (
            <article key={camada.titulo} className={estilos.legenda} data-ativa={ativa === i}>
              <h3>{camada.titulo}</h3>
              <p>{camada.descricao}</p>
              <ul>
                {camada.itens.map((item, n) => (
                  <li key={item} style={{ '--n': n } as CSSProperties}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
