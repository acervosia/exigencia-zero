import { useState } from 'react'
import { ArrowRight, Copy, MessageCircle, QrCode } from 'lucide-react'
import { CHAVE_PIX, PRECO, WHATSAPP_NUMERO } from '../config'
import { contar } from '../dados/armazenamento'
import type { Propriedades } from '../dados/modelos'
import { redigir } from '../servicos/api'
import { copiar, whatsapp } from '../servicos/documento'

const campos = {
  nome: 'Nome completo', cpf: 'CPF', numeroRequerimento: 'Nº do requerimento',
  beneficio: 'Benefício', cidade: 'Cidade',
}

export function Confirmar({ caso, mudar, ocupado, ocupar }: Propriedades & {
  ocupado: boolean, ocupar: (valor: boolean) => void
}) {
  const [pix, mostrarPix] = useState('')
  const [erro, avisar] = useState('')
  const { dados } = caso
  async function pagar() {
    // MOCK: a chave é fictícia e não inicia uma cobrança.
    contar('tocou em pagar')
    mostrarPix(await copiar(CHAVE_PIX) ? 'Chave de teste copiada.' : 'Selecione a chave para copiar.')
  }
  async function liberar() {
    if (caso.texto) return mudar({ etapa: 'pronto' })
    // MOCK: a liberação não consulta o banco.
    contar('já paguei')
    avisar('')
    ocupar(true)
    try {
      const texto = await redigir(caso)
      mudar({ etapa: 'pronto', texto })
    } catch (e) {
      avisar((e as Error).message)
    } finally { ocupar(false) }
  }

  return <main className="largura interna confirmar">
    <h1>Confirme e libere</h1>
    <div className="colunas">
      <fieldset className="campos" disabled={ocupado}>
        <legend>Confira seus dados. Corrija o que precisar.</legend>
        {(Object.keys(campos) as (keyof typeof campos)[]).map(chave =>
          <label key={chave}>{campos[chave]}
            <input value={dados[chave]} maxLength={chave === 'cpf' ? 14 : 240}
              inputMode={chave === 'cpf' ? 'numeric' : 'text'} autoComplete="off"
              onChange={e => mudar({ texto: '', dados: { ...dados, [chave]: e.target.value } })} />
          </label>
        )}
        <label>Quer explicar algo ao INSS com suas palavras? <span className="nota">(opcional)</span>
          <textarea rows={3} maxLength={1500} value={dados.explicacao}
            onChange={e => mudar({ texto: '', dados: { ...dados, explicacao: e.target.value } })} />
        </label>
      </fieldset>
      <section className="pagamento">
        <h2>{caso.carta.tipo === 'negativa' ? 'Recurso' : 'Resposta'} em texto e PDF</h2>
        <strong className="preco">{PRECO}</strong>
        <p>Você paga só pelo documento. O envio pelo Meu INSS é gratuito.</p>
        <p className="nota my-4">Pagamento e contato de teste. Não transfira dinheiro. Para testar, toque em “Já paguei”.</p>
        <button className="botao secundario" onClick={pagar}><QrCode />Pagar com Pix</button>
        {pix && <div className="my-3" role="status">
          <strong className="flex items-center gap-2"><Copy />{pix}</strong>
          <p className="select-all">{CHAVE_PIX}</p>
          <p className="nota">Em um pagamento real, você colaria a chave na área Pix do banco e conferiria o valor e o destinatário.</p>
        </div>}
        <a className="link w-full mt-2" target="_blank" rel="noreferrer"
          href={whatsapp('Olá! Quero saber como liberar meu documento no Exigência Zero.', WHATSAPP_NUMERO)}>
          <MessageCircle />Falar no WhatsApp</a>
      </section>
    </div>
    <div className="acoes">
      {!caso.texto && <p className="resumo-preco">{PRECO} · Pagamento simulado</p>}
      {erro && <p role="alert">{erro}</p>}
      <button className="botao" disabled={ocupado} onClick={liberar}>
        {caso.texto ? 'Ver meu documento' : ocupado ? 'Preparando seu documento…' : erro ? 'Tentar de novo' : 'Já paguei, liberar documento'}<ArrowRight />
      </button>
    </div>
  </main>
}
