import { z } from 'zod'
import type { IncomingMessage, ServerResponse } from 'node:http'
type Entrada = IncomingMessage & { body?: unknown }

export async function consultar(instructions: string, dados: string, arquivos: string[] = []) {
  if ((process.env.AI_PROVIDER || 'openai') !== 'openai') throw Error()
  const content = [
    { type: 'input_text', text: dados },
    ...arquivos.map(url => url.startsWith('data:application/pdf;')
      ? { type: 'input_file', filename: 'carta.pdf', file_data: url }
      : { type: 'input_image', image_url: url }),
  ]
  const retorno = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.AI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.AI_MODEL || 'gpt-4.1-mini', store: false, instructions,
      input: [{ role: 'user', content }], text: { format: { type: 'json_object' } },
    }),
    signal: AbortSignal.timeout(50000),
  })
  if (!retorno.ok) throw Error()
  const resposta = await retorno.json()
  const mensagem = resposta.output.find((item: {type: string}) => item.type === 'message')
  return JSON.parse(mensagem.content.find((item: {type: string}) => item.type === 'output_text').text)
}

export function funcao<T>(esquema: z.ZodType<T>, executar: (dados: T, simular: boolean) => Promise<unknown>) {
  return async (req: Entrada, res: ServerResponse) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Type', 'application/json')
    // Consultar o modo antes de transmitir qualquer arquivo.
    if (req.method === 'HEAD') {
      res.setHeader('X-Modo', process.env.AI_API_KEY?.trim() ? 'analise' : 'exemplo')
      return res.writeHead(204).end()
    }
    if (req.method !== 'POST') return res.writeHead(405).end('{}')
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return res.writeHead(415).end('{}')
    const entrada = esquema.safeParse(req.body)
    if (!entrada.success) return res.writeHead(400).end('{}')
    try {
      // MOCK: sem chave, a simulação fica explícita para o navegador.
      const simulado = !process.env.AI_API_KEY?.trim()
      const resultado = await executar(entrada.data, simulado)
      res.end(JSON.stringify({ resultado, simulado }))
    } catch {
      res.writeHead(502).end('{}')
    }
  }
}
