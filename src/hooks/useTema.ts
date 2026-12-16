import { useEffect, useState } from 'react'

export type Tema = 'light' | 'dark'

// O tema inicial é definido por um script no index.html, antes da primeira pintura.
const temaAtual = (): Tema => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function useTema() {
  const [tema, setTema] = useState<Tema>(temaAtual)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
  }, [tema])

  const alternar = () => {
    const novo: Tema = tema === 'dark' ? 'light' : 'dark'
    setTema(novo)
    try {
      localStorage.setItem('tema', novo)
    } catch {
      // Sem armazenamento (ex.: navegação restrita), o tema vale só para esta visita.
    }
  }

  return { tema, alternar }
}
