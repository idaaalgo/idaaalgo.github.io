import { useSyncExternalStore } from 'react'

/** Acompanha uma media query do CSS, como "(max-height: 500px)". */
export function useMidia(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const midia = window.matchMedia(consulta)
      midia.addEventListener('change', avisar)
      return () => midia.removeEventListener('change', avisar)
    },
    () => window.matchMedia(consulta).matches,
  )
}
