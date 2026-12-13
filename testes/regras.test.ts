import assert from 'node:assert/strict'
import { test } from 'node:test'
import { calcularPrazo } from '../src/servicos/calcularPrazo'
import { analise, pedido, casoAtual } from '../src/dados/modelos'
import { exemplo, minuta } from '../src/dados/exemplo'

test('sem ciência não inventa data', () => assert.equal(calcularPrazo('', false), null))
test('30 dias corridos cruzando o ano', () => {
  assert.deepEqual(calcularPrazo('2026-12-13', false, '2026-12-13'), { final: '12/01/2027', dias: 30 })
})
test('disponibilização eletrônica, ano bissexto e prazo vencido', () => {
  assert.deepEqual(calcularPrazo('2024-01-25', true, '2024-03-01'), { final: '29/02/2024', dias: -1 })
  assert.equal(calcularPrazo('2024-01-25', true, '2024-02-29')?.dias, 0)
})
test('recusa dados incompletos, datas inválidas e resumos longos', () => {
  assert(analise.safeParse(exemplo()).success)
  for (const campos of [{ confianca: 2 }, { tipo: 'carta' }, { dataCarta: '2024-02-31' },
    { documentos: [{}] }, { resumoSimples: 'Uma. Duas. Três. Quatro.' }]) {
    assert(!analise.safeParse({ ...exemplo(), ...campos }).success)
  }
})
test('gera recurso sem inventar fatos, inclui apenas o anexo marcado', () => {
  // MOCK: negativa ilustrativa.
  const carta = { ...exemplo(), tipo: 'negativa' as const }
  const dados = { ...carta.dadosPessoa, cpf: '', beneficio: carta.beneficio, numeroRequerimento: '', explicacao: '' }
  const entrada = { carta, dados, marcados: [1] }
  const texto = minuta(entrada)
  assert.match(texto, /RECURSO ORDINÁRIO/)
  assert.match(texto, /\[preencher: CPF\]/)
  assert.match(texto, /1\. Termo de rescisão/)
  assert.doesNotMatch(texto, /Carteira de trabalho/)
  assert(!pedido.safeParse({ ...entrada, marcados: [4] }).success)
  assert(!pedido.safeParse({ ...entrada, carta: { ...carta, tipo: 'outro' } }).success)
  assert(!casoAtual.safeParse({ ...entrada, etapa: 'pronto', texto: '' }).success)
})
