import { ArrowLeft, CircleHelp, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Janela } from './Janela'
import { PRECO } from '../config'

export function Topo({ inicio, resultado, voltar, reiniciar }: {
  inicio: boolean, resultado: boolean, voltar: () => void, reiniciar: () => void
}) {
  const [aberto, abrir] = useState(false)
  return <header>
    <div className="largura flex items-center justify-between">
      {inicio || resultado ? <div className="marca"><img src="/icone-192.png" alt="" width="36" height="36" />
        Exigência Zero</div> :
        <button className="link" onClick={voltar}><ArrowLeft />Voltar</button>}
      <button className="link" onClick={() => abrir(true)}>
        {inicio ? <><CircleHelp />Como funciona</> : <><RotateCcw />Começar de novo</>}
      </button>
    </div>
    {aberto && <Janela titulo={inicio ? 'Como funciona' : 'Começar de novo?'} fechar={() => abrir(false)}>
      {inicio ? <>
        <ol className="passos">
          <li>Escolha uma foto ou um PDF da carta do INSS.</li>
          <li>Veja de graça o pedido, o prazo estimado e os documentos.</li>
          <li>Confira seus dados. A resposta ou o recurso custa {PRECO}. Aqui o pagamento é simulado.</li>
          <li>Revise o texto e envie você mesmo pelo Meu INSS. Não fazemos o envio.</li>
        </ol>
        <button className="botao" onClick={() => abrir(false)}>Entendi</button>
      </> : <>
        <p className="my-4">Vamos apagar os dados deste caso e o texto salvo neste aparelho.</p>
        <button className="botao" onClick={() => { abrir(false); reiniciar() }}>Apagar e recomeçar</button>
        <button className="link w-full mt-2" onClick={() => abrir(false)}>Cancelar</button>
      </>}
    </Janela>}
  </header>
}
