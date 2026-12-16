import { useState } from 'react'
import { Abertura } from './components/Abertura'
import { Cabecalho } from './components/Cabecalho'
import { Contato } from './components/Contato'
import { Experiencia } from './components/Experiencia'
import { Formacao } from './components/Formacao'
import { Habilidades } from './components/Habilidades'
import { Projetos } from './components/Projetos'
import { Sobre } from './components/Sobre'
import { AvisoMovimento } from './components/AvisoMovimento'
import { useRolagemSuave } from './hooks/useRolagemSuave'
import { comMovimento, definirMovimento } from './lib/movimento'

export default function App() {
  const [movimento, setMovimento] = useState(comMovimento)
  useRolagemSuave(movimento)

  const mudarMovimento = (ligado: boolean) => {
    definirMovimento(ligado)
    setMovimento(ligado)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <Cabecalho movimento={movimento} aoMudarMovimento={mudarMovimento} />
      <AvisoMovimento movimento={movimento} aoMudar={mudarMovimento} />
      {/* A key remonta as seções, para as animações começarem ou saírem do zero */}
      <main id="inicio" key={`pagina-${movimento}`}>
        <Abertura />
        {/* Esta folha desliza por cima da abertura */}
        <div className="folha">
          <Sobre />
          <Habilidades />
          <Experiencia />
          <Projetos />
          <Formacao />
        </div>
      </main>
      {/* O contato fica preso atrás da página e é revelado no fim; por isso o link aponta para cá */}
      <div id="contato" />
      <Contato key={`contato-${movimento}`} />
    </>
  )
}
