import type { Browser, Page } from 'playwright-core'
import { exemplo, minuta } from '../src/dados/exemplo'
import assert from 'node:assert/strict'

export async function outrosEstados(navegador: Browser, url: string, verificar: (p: Page) => void) {
  const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 } })
  verificar(pagina)
  await pagina.goto(url)
  await pagina.getByText('Enviar a carta do INSS').click()
  await pagina.getByLabel('Tirar foto').setInputFiles('public/icone-192.png')
  await pagina.getByText('Confira a carta').waitFor()
  await pagina.getByText('Escolher outra carta').click()
  await pagina.getByLabel('Escolher PDF').setInputFiles('work/exemplo.pdf')
  await pagina.getByText('O que o INSS quer').waitFor()
  await pagina.getByText('Montar minha resposta').click()
  await pagina.getByLabel('Nome completo').fill('Teste de edição')
  await pagina.reload()
  assert.equal(await pagina.getByLabel('Nome completo').inputValue(), 'Teste de edição')
  await pagina.getByText('Voltar').click()
  await pagina.getByText('O que o INSS quer').waitFor()
  await pagina.close()
  console.log('Foto ilegível, nova tentativa, PDF e edição conferidos')

  // MOCK: testa a interface da API, sem transmitir dados a terceiros.
  const recurso = await navegador.newPage({ viewport: { width: 390, height: 844 } })
  verificar(recurso)
  let leitura = 0
  let redacao = 0
  await recurso.route('**/api/*', async rota => {
    const req = rota.request()
    if (req.method() === 'HEAD') return rota.fulfill({ status: 204, headers: { 'X-Modo': 'analise' } })
    if (req.url().endsWith('analisar')) {
      const carta = exemplo()
      leitura++
      carta.tipo = leitura === 1 ? 'outro' : 'negativa'
      carta.motivo = 'Período de trabalho sem comprovação.'
      carta.resumoSimples = 'O INSS não reconheceu um período de trabalho.'
      return rota.fulfill({ json: { resultado: carta, simulado: false } })
    }
    redacao++
    const resultado = redacao === 1 ? {} : { texto: minuta(req.postDataJSON()) }
    return rota.fulfill({ json: { resultado, simulado: false } })
  })
  await recurso.goto(url)
  await recurso.getByText('Enviar a carta do INSS').click()
  await recurso.getByLabel('Escolher PDF').setInputFiles('work/exemplo.pdf')
  await recurso.getByText(/Não identificamos/).waitFor()
  await recurso.getByText('Escolher outra carta').click()
  await recurso.getByLabel('Escolher PDF').setInputFiles('work/exemplo.pdf')
  await recurso.getByText('Negativa', { exact: true }).waitFor()
  assert.equal(await recurso.locator('input[type=date]').inputValue(), '')
  await recurso.getByText('Montar meu recurso').click()
  await recurso.getByLabel(/Quer explicar/).fill('Teste de recurso.')
  await recurso.getByText('Já paguei, liberar documento').click()
  await recurso.getByText('Tentar de novo').click()

  await recurso.getByRole('article').waitFor()
  assert.match(await recurso.getByRole('article').innerText(), /RECURSO ORDINÁRIO[\s\S]+Teste de recurso/)
  await recurso.getByText(/Recurso Ordinário \(Inicial\)/).waitFor()
  await recurso.getByText('Voltar').click()
  await recurso.getByText('Ver meu documento').click()
  await recurso.getByRole('article').waitFor()
  assert.equal(redacao, 2)
  await recurso.close()
  console.log('Outro tipo, negativa, erro de redação e recurso conferidos')
}
