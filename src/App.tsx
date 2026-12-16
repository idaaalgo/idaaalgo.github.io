import { Abertura } from './components/Abertura'
import { Cabecalho } from './components/Cabecalho'
import { Contato } from './components/Contato'
import { Experiencia } from './components/Experiencia'
import { Formacao } from './components/Formacao'
import { Habilidades } from './components/Habilidades'
import { Projetos } from './components/Projetos'
import { Sobre } from './components/Sobre'
import { useRolagemSuave } from './hooks/useRolagemSuave'

export default function App() {
  useRolagemSuave()

  return (
    <>
      <Cabecalho />
      <main id="inicio">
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
      <Contato />
    </>
  )
}
