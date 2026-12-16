import { useEffect, useState } from 'react'
import { pessoa } from '../data/conteudo'
import { useTema } from '../hooks/useTema'
import estilos from './Cabecalho.module.css'

const links = [
  { href: '#sobre', texto: 'Sobre' },
  { href: '#habilidades', texto: 'Habilidades' },
  { href: '#experiencia', texto: 'Experiência' },
  { href: '#projetos', texto: 'Projetos' },
  { href: '#contato', texto: 'Contato' },
]

type Props = {
  movimento: boolean
  aoMudarMovimento: (ligado: boolean) => void
}

export function Cabecalho({ movimento, aoMudarMovimento }: Props) {
  const { tema, alternar } = useTema()
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    if (!aberto) return
    const fecharComEsc = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAberto(false)
    }
    window.addEventListener('keydown', fecharComEsc)
    return () => window.removeEventListener('keydown', fecharComEsc)
  }, [aberto])

  return (
    <header className={estilos.barra} data-aberto={aberto}>
      <a className={estilos.marca} href="#inicio" onClick={() => setAberto(false)}>
        {pessoa.nome} {pessoa.sobrenome}
      </a>

      <nav id="menu" className={estilos.menu} aria-label="Principal">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setAberto(false)}>
            {link.texto}
          </a>
        ))}
      </nav>

      <div className={estilos.acoes}>
        <button
          type="button"
          className={estilos.botao}
          onClick={() => aoMudarMovimento(!movimento)}
          aria-label={movimento ? 'Desligar animações' : 'Ligar animações'}
          title={movimento ? 'Desligar animações' : 'Ligar animações'}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d={movimento ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M7.5 4.5l12 7.5-12 7.5z'} fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          className={estilos.botao}
          onClick={alternar}
          aria-label={tema === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          className={`${estilos.botao} ${estilos.botaoMenu}`}
          onClick={() => setAberto(!aberto)}
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label="Menu"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d={aberto ? 'M6 6l12 12M18 6L6 18' : 'M4 8.5h16M4 15.5h16'}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
