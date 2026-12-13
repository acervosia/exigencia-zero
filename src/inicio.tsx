import { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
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
  const [caso, atualizar] = useState(recuperar)
  const [tarefa, processar] = useState<Promise<Caso> | null>(null)
  const [escolher, abrir] = useState(false)
  const [falha, informar] = useState(false)
  const [ocupado, ocupar] = useState(false)
  const etapa = caso?.etapa ?? (tarefa ? 'leitura' : 'inicio')

  useEffect(() => { informar(!salvar(caso)) }, [caso])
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
      <Topo inicio={etapa === 'inicio'} resultado={etapa === 'resultado'} voltar={voltar} reiniciar={() => reiniciar()} />
    </div>
    {falha && <p role="alert" className="aviso">Não conseguimos acessar os dados salvos. Confira o armazenamento do navegador.</p>}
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
