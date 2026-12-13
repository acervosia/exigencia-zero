import { chromium, type Page } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync } from 'node:fs'
import { preview } from 'vite'
import { CHAVE_PIX } from '../src/config'
import { outrosEstados } from './estados'

mkdirSync('entrega/prints', { recursive: true })
mkdirSync('work', { recursive: true })
const servidor = await preview({ preview: { host: '127.0.0.1', port: 4281, strictPort: true } })
const url = 'http://127.0.0.1:4281'
const erros: string[] = []
function verificar(pagina: Page) {
  pagina.setDefaultTimeout(10000)
  pagina.on('pageerror', e => erros.push(e.message))
  pagina.on('console', e => { if (e.type() === 'error') erros.push(e.text()) })
}

async function fluxo(pagina: Page, width: number) {
  verificar(pagina)
  const height = width === 390 ? 844 : 900
  const botao = (name: string) => pagina.getByRole('button', { name })
  const clicar = (nome: string) => botao(nome).click()
  async function foto(nome: string) {
    await pagina.evaluate(() => document.fonts.ready)
    const medidas = await pagina.evaluate(() => {
      const barra = document.querySelector('.acoes')?.getBoundingClientRect()
      return { largura: document.documentElement.scrollWidth, altura: document.documentElement.scrollHeight,
        visivel: !barra || (barra.top >= 0 && barra.bottom <= innerHeight) }
    })
    assert.equal(medidas.largura, width, nome)
    assert(medidas.visivel, nome)
    if (medidas.altura > height && nome[0] !== '1') {
      await pagina.setViewportSize({ width, height: medidas.altura })
    }
    await pagina.screenshot({ path: 'entrega/prints/' + nome + '-' + width + '.png' })
    await pagina.setViewportSize({ width, height })
  }
  await pagina.setViewportSize({ width, height })
  await pagina.goto(url)
  await botao('Enviar a carta').waitFor()
  await pagina.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await foto('1-inicio')
  await clicar('Enviar a carta')
  await pagina.screenshot({ path: 'work/opcoes-' + width + '.png' })
  await pagina.getByLabel('Escolher fotos').setInputFiles(['public/icone-512.png','public/icone-512.png'])
  await pagina.getByText('Lendo sua carta').waitFor()
  await pagina.locator('li[aria-current=step]').filter({ hasText: 'Entendendo' }).waitFor()
  await foto('2-leitura')
  await pagina.getByText('O que o INSS quer').waitFor()
  await pagina.getByLabel('Usar a data').check()
  await pagina.locator('input[type=date]').fill('2020-01-01')
  await pagina.getByText('O prazo era 05/02/2020').waitFor()
  await pagina.getByLabel('Usar a data').uncheck()
  await pagina.locator('input[type=date]').fill(await pagina.evaluate(() => {
    const d = new Date()
    return new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0,10)
  }))
  await clicar('Carteira de trabalho')
  await pagina.reload()
  await pagina.getByText('Já tenho').waitFor()
  await foto('3-resultado')
  await clicar('Montar minha resposta')
  await pagina.getByLabel('Cidade').fill('Divinópolis')
  await pagina.getByLabel('Cidade').blur()
  await foto('4-confirmar')
  await clicar('Pagar com Pix')
  await pagina.getByText('Chave de teste copiada.').waitFor()
  assert.equal(await pagina.evaluate(() => navigator.clipboard.readText()), CHAVE_PIX)
  assert.match(await pagina.getByText('Falar no WhatsApp').getAttribute('href') || '', /^https:\/\/wa.me\/55/)
  await clicar('Já paguei')
  const previa = pagina.getByRole('article')
  await previa.waitFor()
  assert.match(await previa.innerText(), /1\. Carteira de trabalho/)
  assert.doesNotMatch(await previa.innerText(), /Termo de rescisão/)
  await foto('5-documento')
  await clicar('Copiar')
  await pagina.getByText('Texto copiado.').waitFor()
  assert.equal((await pagina.evaluate(() => navigator.clipboard.readText())).replaceAll('\r\n','\n'), await previa.textContent())
  const download = pagina.waitForEvent('download')
  await clicar('Baixar PDF')
  const pdf = await download
  await pdf.saveAs('work/exemplo.pdf')
  assert.equal(readFileSync('work/exemplo.pdf').subarray(0,5).toString(), '%PDF-')
  await clicar('Enviar no WhatsApp')
  const link = new URL((await pagina.getByText('Abrir WhatsApp').getAttribute('href'))!)
  assert.equal(link.host, 'wa.me')
  assert.equal(link.searchParams.get('text'), await previa.textContent())
  await clicar('Fechar')
  await clicar('Sim')
  await pagina.context().setOffline(true)
  await pagina.reload()
  await pagina.getByText('Obrigado por responder.').waitFor()
  await pagina.context().setOffline(false)
  await clicar('Começar de novo')
  await clicar('Apagar e recomeçar')
  await pagina.reload()
  await botao('Enviar a carta').waitFor()
  assert.equal(await pagina.evaluate(() => localStorage.length), 0)
  console.log('Fluxo completo em', width)
}

try {
  const navegador = await chromium.launch({ channel: process.env.NAVEGADOR || 'chrome' })
  try {
    for (const width of [390,1280]) {
      const pagina = await navegador.newPage({ permissions: ['clipboard-write','clipboard-read'], locale: 'pt-BR' })
      try { await fluxo(pagina, width) } finally { await pagina.close() }
    }
    await outrosEstados(navegador, url, verificar)
    assert.deepEqual(erros, [])
  } finally { await navegador.close() }
} finally { await servidor.close() }
