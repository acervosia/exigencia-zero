import { useState } from 'react'
import { Copy, Download, MessageCircle } from 'lucide-react'
import { Protocolo } from '../componentes/Protocolo'
import { Janela } from '../componentes/Janela'
import { contar } from '../dados/armazenamento'
import type { Propriedades } from '../dados/modelos'
import { copiar, baixar, whatsapp } from '../servicos/documento'

export function Pronto({ caso, mudar }: Propriedades) {
  const [aviso, avisar] = useState('')
  const [baixando, baixarAgora] = useState(false)
  const [compartilhar, abrir] = useState(false)
  async function copiarTexto() {
    const sucesso = await copiar(caso.texto)
    avisar(sucesso ? 'Texto copiado.' : 'Selecione o texto da prévia e use a opção Copiar.')
    if (sucesso) contar('copiou')
  }
  async function gerar() {
    baixarAgora(true)
    try {
      await baixar(caso.texto)
      contar('baixou PDF')
      avisar('Download do PDF iniciado.')
    } catch {
      avisar('O PDF não ficou pronto. Tente de novo ou copie o texto.')
    } finally { baixarAgora(false) }
  }
  return <main className="largura interna documento">
    <h1>Seu documento está pronto</h1>
    <div className="colunas">
      <div>
        <p className="mb-4">Revise o texto e complete os campos entre colchetes antes de enviar.</p>
        <div className="mesa">
          <article className="previa" tabIndex={0} aria-label="Prévia do documento">{caso.texto}</article>
        </div>
      </div>
      <Protocolo caso={caso} mudar={mudar} />
    </div>
    <div className="acoes">
      {aviso && <p role="status">{aviso}</p>}
      <div className="botoes">
        <button className="botao secundario" onClick={copiarTexto}><Copy />Copiar</button>
        <button className="botao" onClick={gerar} disabled={baixando}><Download />{baixando ? 'Gerando…' : 'Baixar PDF'}</button>
        <button className="botao secundario" aria-label="Enviar no WhatsApp" onClick={() => abrir(true)}>
          <MessageCircle /><span><span className="apenas-desktop">Enviar no </span>WhatsApp</span></button>
      </div>
    </div>
    {compartilhar && <Janela titulo="Enviar no WhatsApp?" fechar={() => abrir(false)}>
      <p className="my-4">O texto inclui dados pessoais. Abra o WhatsApp só se quiser compartilhar esses dados.
        Confira o contato antes de enviar.</p>
      <a className="botao" href={whatsapp(caso.texto)} rel="noreferrer" target="_blank"
        onClick={() => { contar('abriu compartilhamento'); abrir(false) }}>Abrir WhatsApp</a>
    </Janela>}
  </main>
}
