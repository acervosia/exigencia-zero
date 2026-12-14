import { casoAtual, type Caso } from './modelos'
const chave = 'exigencia-zero.v1'

export function recuperar(): { caso: Caso | null, falha: boolean } {
  try {
    const registro = localStorage.getItem(chave)
    const caso = registro === null ? null : casoAtual.parse(JSON.parse(registro))
    return { caso, falha: false }
  } catch {
    return { caso: null, falha: true }
  }
}

export function salvar(caso: Caso | null) {
  try {
    if (caso) localStorage.setItem(chave, JSON.stringify(caso))
    else localStorage.removeItem(chave)
    return true
  } catch { return false }
}

// MOCK: contadores da sessão, sem conteúdo da carta.
export function contar(evento: string) {
  console.count('Exigência Zero / ' + evento)
}
