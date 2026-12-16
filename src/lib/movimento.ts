// O index.html define data-movimento antes da primeira pintura: vale a escolha
// salva pela pessoa ou, na falta dela, a configuração do sistema.

export const comMovimento = () => document.documentElement.dataset.movimento !== 'nao'

export function definirMovimento(ligado: boolean) {
  const valor = ligado ? 'sim' : 'nao'
  document.documentElement.dataset.movimento = valor
  try {
    localStorage.setItem('movimento', valor)
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
}

export function jaEscolheuMovimento() {
  try {
    return localStorage.getItem('movimento') !== null
  } catch {
    return false
  }
}
