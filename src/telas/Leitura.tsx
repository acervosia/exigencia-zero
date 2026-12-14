import { useEffect, useState } from 'react'
import { Check, FileQuestion } from 'lucide-react'
import { Carta } from '../componentes/Carta'
import { analisar } from '../servicos/api'
import type { Caso } from '../dados/modelos'

const passos = ['Lendo a carta', 'Entendendo o pedido', 'Separando os documentos']
export function Leitura({ tarefa, finalizar, tentar }: {
  tarefa: ReturnType<typeof analisar>, finalizar: (caso: Caso) => void, tentar: () => void
}) {
  const [passo, avancar] = useState(0)
  const [erro, avisar] = useState('')
  useEffect(() => {
    let ativa = true
    const tempos = [setTimeout(() => avancar(1), 950), setTimeout(() => avancar(2), 1900)]
    const minimo = new Promise<void>(fim => tempos.push(setTimeout(fim, 2900)))
    Promise.all([tarefa, minimo]).then(([caso]) => { if (ativa) finalizar(caso) })
      .catch(e => { if (ativa) avisar(e.message || 'Tente de novo com outra foto.') })
    return () => { ativa = false; tempos.forEach(clearTimeout) }
  }, [tarefa, finalizar])
  return <main className="leitura largura">
    <Carta />
    {erro ? <section role="alert" className="leitura-erro">
      <span className="sinal-erro"><FileQuestion size={28} /></span>
      <h1>Confira a carta</h1><p>{erro}</p>
      <button className="botao mt-6" onClick={tentar}>Escolher outra carta</button>
    </section> : <section>
      <h1>Lendo sua carta</h1>
      <ol aria-live="polite">{passos.map((p, i) =>
        <li key={p} aria-current={i === passo ? 'step' : undefined}>
          <span className={i < passo ? 'feito' : ''}>{i < passo ? <Check size={18} /> : i + 1}</span>{p}
        </li>)}</ol>
    </section>}
  </main>
}
