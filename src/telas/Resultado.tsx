import { ArrowRight, Check } from 'lucide-react'
import { Prazo } from '../componentes/Prazo'
import type { Propriedades } from '../dados/modelos'

export function Resultado({ caso, mudar }: Propriedades) {
  const { carta, marcados } = caso
  const recurso = carta.tipo === 'negativa'
  return <main className="largura interna resultado">
    <div className="titulo">
      <span className="tipo">{recurso ? 'Negativa' : 'Exigência'}</span>
      <h1>{recurso ? 'Por que o INSS negou' : 'O que o INSS quer'}</h1>
    </div>
    <div className="colunas">
      <div>
        <p className="resumo">{carta.resumoSimples}</p>
        {recurso && <p className="mt-3">Você pode recorrer de graça pelo Meu INSS, sem advogado.</p>}
        {carta.avisos.map((aviso, i) => <p className="nota mt-2" key={i}>{aviso}</p>)}
        <Prazo caso={caso} mudar={mudar} />
      </div>
      <section>
        <h2>Documentos para separar</h2>
        <p className="nota mt-1 mb-4">{carta.documentos.length ?
          'Marque os que você já tem e vai anexar.' : 'Confira na carta se há algo a anexar.'}</p>
        <div className="lista">
          {carta.documentos.map((d, i) => {
            const tem = marcados.includes(i)
            return <button key={i} aria-pressed={tem} onClick={() => mudar({
              texto: '', marcados: tem ? marcados.filter(n => n !== i) : [...marcados, i],
            })}>
              <span className="quadrado">{tem && <Check size={20} />}</span>
              <span>
                <strong>{d.nome}</strong>
                <span className="estado">{tem ? 'Já tenho' : d.obrigatorio ? 'Obrigatório' : 'Se tiver'}</span>
                <span>{d.porQue}</span>
                <span className="nota mt-1 block">{d.ondeConseguir}</span>
              </span>
            </button>
          })}
        </div>
      </section>
    </div>
    <div className="acoes"><button className="botao" onClick={() => mudar({ etapa: 'confirmar' })}>
      {recurso ? 'Montar meu recurso' : 'Montar minha resposta'}<ArrowRight />
    </button></div>
  </main>
}
