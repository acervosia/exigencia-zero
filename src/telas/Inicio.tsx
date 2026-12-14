import { useState } from 'react'
import { ArrowRight, Camera, FileText, Images, LockKeyhole, Upload } from 'lucide-react'
import { Carta } from '../componentes/Carta'
import { Janela } from '../componentes/Janela'
import { PRECO } from '../config'

const opcoes = [
  { titulo: 'Tirar foto', icone: Camera, tipo: 'image/*' },
  { titulo: 'Escolher fotos', icone: Images, tipo: 'image/*' },
  { titulo: 'Escolher PDF', icone: FileText, tipo: 'application/pdf' },
]

export function Inicio({ enviar, escolher }: { enviar: (arquivos?: File[]) => void, escolher: boolean }) {
  const [aberto, abrir] = useState(escolher)
  return <main className="largura inicio">
    <div className="apresentacao">
      <div className="conteudo-inicio">
        <div className="chamada">
          <h1>Entenda a carta do INSS e <span>responda você mesmo.</span></h1>
          <p>Veja o que foi pedido, o prazo e quais documentos separar. A explicação é grátis.</p>
        </div>
        <div className="enviar">
          <button className="botao" onClick={() => abrir(true)}><Upload />Enviar a carta do INSS</button>
          <button className="link" onClick={() => enviar()}>Testar com uma carta de exemplo<ArrowRight /></button>
        </div>
      </div>
      <Carta />
    </div>
    <footer>
      <span className="flex gap-2 items-center"><LockKeyhole />Não guardamos sua carta no servidor.</span>
      <strong>Não somos o INSS.</strong>
    </footer>
    {aberto && <Janela titulo="Enviar a carta" fechar={() => abrir(false)}>
      <p className="mt-2 mb-4">Escolha até 5 fotos ou um PDF de até 3 MB. Mostre a página inteira.</p>
      <div className="opcoes">
        {opcoes.map(({ titulo, icone: Icone, tipo }, i) => <label key={titulo}>
          <Icone />{titulo}
          <input type="file" className="sr-only" aria-label={titulo} accept={tipo}
            capture={i === 0 ? 'environment' : undefined} multiple={i === 1}
            onChange={e => { if (e.target.files?.length) enviar(Array.from(e.target.files)) }} />
        </label>)}
      </div>
      <p className="nota mt-4">Com IA ativa, a carta é enviada à OpenAI. Sem IA, você verá um exemplo.
        O provedor pode reter dados por segurança. O resultado fica neste aparelho.</p>
      <p className="nota mt-2">O documento final custa {PRECO}. O pagamento é simulado.</p>
    </Janela>}
  </main>
}
