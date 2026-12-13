import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Janela({ titulo, fechar, children }: {
  titulo: string, fechar: () => void, children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const elemento = ref.current!
    elemento.showModal()
    return () => elemento.close()
  }, [])
  return <dialog ref={ref} onCancel={fechar} aria-labelledby="titulo-janela"
    onClick={e => { if (e.target === ref.current) fechar() }}>
    <section className="p-6 pt-4">
      <div className="flex justify-between items-center gap-2">
        <h2 id="titulo-janela">{titulo}</h2>
        <button className="icone" aria-label="Fechar" onClick={fechar}><X /></button>
      </div>
      {children}
    </section>
  </dialog>
}
