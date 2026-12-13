import { z } from 'zod'
import { exemplo, minuta } from '../dados/exemplo'
import { analise, redacao, type Caso } from '../dados/modelos'
import { preparar } from './arquivos'

async function chamar<T>(rota: string, corpo: unknown, esquema: z.ZodType<T>, simular: () => T) {
  let ativo = false
  try {
    const consulta = await fetch('/api/' + rota, {
      method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(8000),
    })
    const modo = consulta.headers.get('X-Modo')
    // MOCK: sem chave, a carta e os dados digitados ficam no aparelho.
    if (modo === 'exemplo') return { resultado: simular(), simulado: true }
    if (modo !== 'analise') throw Error()
    ativo = true
    const resposta = await fetch('/api/' + rota, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo), signal: AbortSignal.timeout(60000),
    })
    if (!resposta.ok) throw Error()
    return z.object({ resultado: esquema, simulado: z.boolean() }).parse(await resposta.json())
  } catch {
    // MOCK: sem a função durante o desenvolvimento.
    if (!ativo && (import.meta.env.DEV || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname))) return { resultado: simular(), simulado: true }
    throw Error('Não foi possível concluir agora. Confira sua conexão e tente de novo.')
  }
}

export async function analisar(arquivos?: File[]): Promise<Caso> {
  // MOCK: opção explícita de testar sem enviar carta.
  const { resultado: carta, simulado } = arquivos ?
    await chamar('analisar', { arquivos: await preparar(arquivos) }, analise, exemplo) :
    { resultado: exemplo(), simulado: true }
  if (carta.confianca < .5) throw Error('A carta ficou difícil de ler. Tire outra foto com boa luz, sem cortar as bordas.')
  if (carta.tipo === 'outro') throw Error('Não identificamos uma exigência ou negativa do INSS. Confira se escolheu a carta certa.')
  const { dadosPessoa, beneficio, numeroRequerimento } = carta
  return {
    etapa: 'resultado', carta, exemplo: simulado, data: simulado ? carta.dataCarta : '',
    eletronica: false, marcados: [], texto: '',
    dados: { ...dadosPessoa, beneficio, numeroRequerimento, explicacao: '' },
  }
}

export async function redigir({ carta, dados, marcados, exemplo }: Caso) {
  const entrada = { carta, dados, marcados }
  // MOCK: o exemplo nunca transmite os dados digitados.
  const simular = () => ({ texto: minuta(entrada) })
  if (exemplo) return simular().texto
  const resposta = await chamar('redigir', entrada, redacao, simular)
  if (resposta.simulado) throw Error('A redação está indisponível. Seus dados continuam aqui. Tente de novo depois.')
  return resposta.resultado.texto
}
