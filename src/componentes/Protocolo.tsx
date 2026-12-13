import type { Propriedades } from '../dados/modelos'
import { contar } from '../dados/armazenamento'

export function Protocolo({ caso, mudar }: Propriedades) {
  const { carta, entendeu } = caso
  const recurso = carta.tipo === 'negativa'
  const passos = recurso ? [
    'Entre no Meu INSS com sua conta gov.br.',
    'Em “Do que você precisa?”, digite “Recurso ordinário”.',
    'Escolha “Recurso Ordinário (Inicial)” e siga as instruções. Anexe o recurso, RG, CPF e provas.',
    'Envie e acompanhe em “Consultar Pedidos”.',
  ] : [
    'Entre no Meu INSS com sua conta gov.br.',
    'Procure “Cumprimento de exigência” e escolha o protocolo do pedido.',
    'Informe que está cumprindo a exigência. Use o “+” para anexar os arquivos.',
    'Toque em “Avançar” e “Finalizar”. Acompanhe em “Consultar Pedidos”.',
  ]
  return <section>
    <h2>Como enviar pelo Meu INSS</h2>
    <ol className="passos">{passos.map(p => <li key={p}>{p}</li>)}</ol>
    <h2>O que anexar</h2>
    <ul className="list-disc pl-5 my-3">
      <li>{recurso ? 'Recurso por escrito, RG e CPF' : 'Sua resposta à exigência'}</li>
      {carta.documentos.map((d,i) => <li key={i}>{d.nome}
        {!caso.marcados.includes(i) && (d.obrigatorio ? ' (falta separar)' : ' (se tiver)')}</li>)}
    </ul>
    <p className="nota">Junte as páginas de cada documento em um PDF. Não envie por e-mail.
      Se precisar de ajuda, ligue para o 135.</p>
    <a className="link mt-2" href="https://meu.inss.gov.br/" target="_blank" rel="noreferrer">Abrir o Meu INSS</a>
    <div className="pesquisa">
      <strong>Entendeu o que o INSS pediu?</strong>
      <div className="flex gap-2 mt-3">{(['Sim','Não'] as const).map(r =>
        <button key={r} className={'botao ' + (entendeu === r ? '' : 'secundario')}
          aria-pressed={entendeu === r} onClick={() => {
            if (r !== entendeu) contar('entendeu: ' + r)
            mudar({ entendeu: r })
          }}>{r}</button>)}</div>
      {entendeu && <p role="status" className="nota mt-2">{entendeu === 'Sim' ?
        'Obrigado por responder.' : 'Antes de enviar, tire suas dúvidas pelo 135.'}</p>}
    </div>
  </section>
}
