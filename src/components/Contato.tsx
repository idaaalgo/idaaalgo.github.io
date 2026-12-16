import type { FocusEvent } from 'react'
import { pessoa } from '../data/conteudo'
import estilos from './Contato.module.css'
import { LetrasElasticas } from './LetrasElasticas'

// O contato fica atrás da página. Quem chega pelo teclado precisa que ela suba até o fim
const mostrar = (evento: FocusEvent) => {
  if (evento.target.matches(':focus-visible')) {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })
  }
}

export function Contato() {
  return (
    <footer className={estilos.secao} onFocus={mostrar}>
      <LetrasElasticas nivel="h2" palavras={['Vamos', 'conversar?']} className={estilos.titulo} />
      <div className={estilos.base}>
        <div>
          <p className={estilos.texto}>Estou em busca de uma vaga em desenvolvimento.</p>
          <a className={estilos.email} href={`mailto:${pessoa.email}`}>
            {pessoa.email}
          </a>
        </div>
        <ul className={estilos.links}>
          <li>
            <a href={pessoa.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={pessoa.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>{pessoa.local}</li>
        </ul>
      </div>
    </footer>
  )
}
