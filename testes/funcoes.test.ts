import { test } from 'node:test'
import assert from 'node:assert/strict'
import analisar from '../api/analisar'
import redigir from '../api/redigir'
import { exemplo } from '../src/dados/exemplo'

async function chamar(funcao: typeof analisar, body: unknown, method = 'POST') {
  const req = { method, headers: { 'content-type': 'application/json' }, body }
  let status = 200
  let retorno = ''
  const res = {
    setHeader() {},
    writeHead(codigo: number) { status = codigo; return this },
    end(json: string) { retorno = json },
  }
  await funcao(req as never, res as never)
  return { status, ...JSON.parse(retorno) }
}

// MOCK: nenhum dado ou pedido vai para um serviço externo.
const arquivo = { arquivos: ['data:application/pdf;base64,JVBERi0='] }
const carta = exemplo()
const entrada = { carta, marcados: [0], dados: {
  ...carta.dadosPessoa, explicacao: '', numeroRequerimento: '', beneficio: carta.beneficio,
} }

test('recusa envio inválido antes da IA', async () => {
  assert.equal((await chamar(analisar, {}, 'GET')).status, 405)
  assert.equal((await chamar(analisar, { arquivos: [] })).status, 400)
  assert.equal((await chamar(analisar, { arquivos: ['https://example.invalid'] })).status, 400)
  assert.equal((await chamar(redigir, {})).status, 400)
})

test('sem chave, marca os dois retornos como simulação', async () => {
  delete process.env.AI_API_KEY
  const leitura = await chamar(analisar, arquivo)
  assert.equal(leitura.simulado, true)
  assert.equal(leitura.resultado.tipo, 'exigencia')
  const resposta = await chamar(redigir, entrada)
  assert.equal(resposta.simulado, true)
  assert.match(resposta.resultado.texto, /RESPOSTA À EXIGÊNCIA/)
})

test('valida respostas e trata erro do provedor sem vazar conteúdo', async t => {
  process.env.AI_PROVIDER = 'openai'
  process.env.AI_API_KEY = 'simulacao-local'
  let conteudo: unknown = carta
  const envio = t.mock.method(globalThis, 'fetch', async (_url: string, opcoes: RequestInit) => {
    const corpo = JSON.parse(String(opcoes.body))
    assert.equal(corpo.store, false)
    return Response.json({ output: [{ type: 'message', content: [
      { type: 'output_text', text: JSON.stringify(conteudo) },
    ] }] })
  })
  const leitura = await chamar(analisar, arquivo)
  assert.equal(leitura.simulado, false)
  assert.deepEqual(leitura.resultado, carta)
  conteudo = { texto: 'Resposta à exigência de teste.' }
  assert.deepEqual((await chamar(redigir, entrada)).resultado, conteudo)
  conteudo = { tipo: 'incompleto' }
  assert.deepEqual(await chamar(analisar, arquivo), { status: 502 })
  assert.equal(envio.mock.calls.length, 3)
})
