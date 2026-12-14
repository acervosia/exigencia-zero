import { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Janela } from './componentes/Janela'
import { Topo } from './componentes/Topo'
import { recuperar, salvar, contar } from './dados/armazenamento'
import type { Caso } from './dados/modelos'
import { analisar } from './servicos/api'
import { Inicio } from './telas/Inicio'
import { Leitura } from './telas/Leitura'
import { Resultado } from './telas/Resultado'
import { Confirmar } from './telas/Confirmar'
import { Pronto } from './telas/Pronto'
import './estilo/tokens.css'
import './estilo/base.css'
import './estilo/entrada.css'
import './estilo/caso.css'

function Aplicativo() {
  const [inicial] = useState(recuperar)
  const [caso, atualizar] = useState(inicial.caso)
  const [protegido, proteger] = useState(inicial.falha)
  const [confirmandoLimpeza, confirmarLimpeza] = useState(false)
  const [tarefa, processar] = useState<Promise<Caso> | null>(null)
  const [escolher, abrir] = useState(false)
  const [falha, informar] = useState(false)
  const [ocupado, ocupar] = useState(false)
  const etapa = caso?.etapa ?? (tarefa ? 'leitura' : 'inicio')

  useEffect(() => {
    if (caso && caso !== inicial.caso && !protegido) informar(!salvar(caso))
  }, [caso, inicial.caso, protegido])
  useEffect(() => {
    window.scrollTo(0, 0)
    const titulo = document.querySelector('h1')
    if (titulo) {
      titulo.tabIndex = -1
      titulo.focus({ preventScroll: true })
    }
    if (etapa === 'resultado') contar('viu explicação')
    if (etapa === 'confirmar') contar('viu preço')
  }, [etapa])

  const finalizar = useCallback((novo: Caso) => {
    processar(null)
    atualizar(novo)
  }, [])
  function enviar(arquivos?: File[]) {
    abrir(false)
    contar(arquivos ? 'enviou carta' : 'abriu exemplo')
    const leitura = analisar(arquivos)
    leitura.catch(() => undefined) // A tela de leitura apresenta o erro quando montada.
    processar(leitura)
  }
  function reiniciar(selecionar = false) {
    abrir(selecionar)
    processar(null)
    atualizar(null)
  }
  function apagarCaso() {
    const apagou = salvar(null)
    informar(!apagou)
    if (apagou) {
      proteger(false)
      reiniciar()
    }
  }
  function mudar(campos: Partial<Caso>) {
    atualizar(anterior => anterior ? { ...anterior, ...campos } : null)
  }
  function voltar() {
    if (etapa === 'pronto') mudar({ etapa: 'confirmar' })
    else if (etapa === 'confirmar') mudar({ etapa: 'resultado' })
    else reiniciar()
  }

  return <>
    <div inert={ocupado}>
      <Topo inicio={etapa === 'inicio'} resultado={etapa === 'resultado'} voltar={voltar} reiniciar={apagarCaso} />
    </div>
    {protegido && <div className="aviso" inert={ocupado}>
      <p role="alert">Não conseguimos abrir o caso salvo. Novos casos ficam só nesta sessão até você apagar o caso salvo.</p>
      <button className="link underline" onClick={() => confirmarLimpeza(true)}>Apagar caso salvo</button>
    </div>}
    {confirmandoLimpeza && <Janela titulo="Apagar caso salvo?" fechar={() => confirmarLimpeza(false)}>
      <p className="my-4">Vamos apagar o caso deste aparelho e voltar ao início.</p>
      <button className="botao" onClick={() => { confirmarLimpeza(false); apagarCaso() }}>Apagar e recomeçar</button>
      <button className="link w-full mt-2" onClick={() => confirmarLimpeza(false)}>Cancelar</button>
    </Janela>}
    {falha && <p role="alert" className="aviso">Não conseguimos atualizar o caso salvo. Confira o armazenamento do navegador.</p>}
    {caso?.exemplo && <p className="aviso">Exemplo fictício. Não use estes dados para enviar ao INSS.</p>}
    {etapa === 'inicio' && <Inicio enviar={enviar} escolher={escolher} />}
    {tarefa && <Leitura tarefa={tarefa} finalizar={finalizar} tentar={() => reiniciar(true)} />}
    {caso?.etapa === 'resultado' && <Resultado caso={caso} mudar={mudar} />}
    {caso?.etapa === 'confirmar' && <Confirmar caso={caso} mudar={mudar} ocupado={ocupado} ocupar={ocupar} />}
    {caso?.etapa === 'pronto' && <Pronto caso={caso} mudar={mudar} />}
  </>
}
createRoot(document.getElementById('root')!).render(<Aplicativo />)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => console.warn('Modo sem internet indisponível.'))
}
