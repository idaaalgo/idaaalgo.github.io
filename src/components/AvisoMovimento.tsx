import { useState } from 'react'
import { jaEscolheuMovimento } from '../lib/movimento'
import estilos from './AvisoMovimento.module.css'

type Props = {
  movimento: boolean
  aoMudar: (ligado: boolean) => void
}

/** Aparece só para quem tem as animações desligadas no sistema e ainda não escolheu. */
export function AvisoMovimento({ movimento, aoMudar }: Props) {
  const [fechado, setFechado] = useState(jaEscolheuMovimento)
  if (movimento || fechado) return null

  const escolher = (ligado: boolean) => {
    setFechado(true)
    // Ficar sem animação não muda a página, então só a outra escolha precisa agir
    if (ligado) aoMudar(true)
  }

  return (
    <aside className={estilos.aviso} aria-label="Animações">
      <p>As animações estão desligadas no seu aparelho. Este site foi feito para ser visto com elas.</p>
      <div>
        <button type="button" className={estilos.ligar} onClick={() => escolher(true)}>
          Ligar animações
        </button>
        <button type="button" onClick={() => escolher(false)}>
          Agora não
        </button>
      </div>
    </aside>
  )
}
