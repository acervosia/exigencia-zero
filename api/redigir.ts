import { minuta } from '../src/dados/exemplo.js'
import { pedido, redacao } from '../src/dados/modelos.js'
import { redigir } from './_prompts/regras.js'
import { consultar, funcao } from './_prompts/servidor.js'

export default funcao(pedido, async (dados, simular) => {
  // MOCK: minuta com os campos confirmados.
  if (simular) return { texto: minuta(dados) }
  return redacao.parse(await consultar(redigir, JSON.stringify(dados)))
})
