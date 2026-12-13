import { z } from 'zod'
import { MAX_FOTOS, LIMITE } from '../src/config.js'
import { exemplo } from '../src/dados/exemplo.js'
import { analise } from '../src/dados/modelos.js'
import { analisar } from './_prompts/regras.js'
import { consultar, funcao } from './_prompts/servidor.js'

const entrada = z.object({
  arquivos: z.array(z.string().regex(/^data:(image\/jpeg|application\/pdf);base64,[A-Za-z0-9+/]+={0,2}$/))
    .min(1).max(MAX_FOTOS),
}).refine(({ arquivos }) => {
  if (arquivos.length > 1 && arquivos.some(a => !a.startsWith('data:image'))) return false
  return arquivos.reduce((n, a) => n + a.length, 0) <= LIMITE * 4 / 3 + 200
})

export default funcao(entrada, async ({ arquivos }, simular) => {
  // MOCK: a carta não é interpretada no modo de exemplo.
  if (simular) return exemplo()
  return analise.parse(await consultar(analisar, 'Analise esta carta e devolva JSON.', arquivos))
})
