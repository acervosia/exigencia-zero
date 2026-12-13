import { CalendarDays } from 'lucide-react'
import type { Propriedades } from '../dados/modelos'
import { calcularPrazo, hoje } from '../servicos/calcularPrazo'

export function Prazo({ caso, mudar }: Propriedades) {
  const { data, eletronica, carta } = caso
  const prazo = calcularPrazo(data, eletronica)
  const vencido = prazo && prazo.dias < 0
  return <section className={'prazo' + (vencido ? ' vencido' : '')}>
    <h2><CalendarDays /> Prazo estimado</h2>
    <div aria-live="polite">
      {prazo ? <>
        <strong>{vencido ? 'O prazo era' : 'Você tem até'} {prazo.final}</strong>
        <p>{vencido ? 'Essa data já passou. Ligue para o 135.' : prazo.dias === 0 ? 'Termina hoje.' :
          prazo.dias === 1 ? 'Falta 1 dia.' : 'Faltam ' + prazo.dias + ' dias.'}</p>
      </> : <p>Informe a data para calcular o prazo.</p>}
    </div>
    <label>{eletronica ? 'Quando a carta ficou disponível?' : 'Quando você viu a carta?'}
      <input type="date" value={data} max={hoje()} onChange={e => {
        const valor = e.target.value
        mudar({ data: valor > hoje() ? '' : valor })
      }} />
    </label>
    <label className="selecao">
      <input type="checkbox" checked={eletronica}
        onChange={() => mudar({ eletronica: !eletronica, data: '' })} />
      Usar a data de disponibilização no Meu INSS
    </label>
    <p className="nota">{eletronica ? 'Contamos 5 dias até a ciência e mais 30 dias corridos.' :
      'Contamos 30 dias corridos.'} Confira o prazo exato no Meu INSS.</p>
    {carta.tipo === 'exigencia' && <p className="nota mt-2">Se precisar de mais tempo, peça a prorrogação ao INSS.</p>}
  </section>
}
