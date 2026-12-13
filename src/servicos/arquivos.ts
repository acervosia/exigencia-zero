import { LIMITE, MAX_FOTOS } from '../config'

function ler(arquivo: Blob): Promise<string> {
  return new Promise((resolver, rejeitar) => {
    const leitor = new FileReader()
    leitor.onload = () => resolver(String(leitor.result))
    leitor.onerror = () => rejeitar(new Error('Escolha o arquivo de novo.'))
    leitor.readAsDataURL(arquivo)
  })
}

async function comprimir(foto: File, limite: number) {
  const imagem = await createImageBitmap(foto).catch(() => null)
  if (!imagem || Math.min(imagem.width, imagem.height) < 250) {
    imagem?.close()
    throw new Error('Não conseguimos ler a foto. Tire outra com boa luz e mostre a página inteira.')
  }
  const tela = document.createElement('canvas')
  try {
    const escala = Math.min(1, 2200 / Math.max(imagem.width, imagem.height))
    tela.width = imagem.width * escala
    tela.height = imagem.height * escala
    const contexto = tela.getContext('2d')!
    contexto.fillStyle = '#fff'
    contexto.fillRect(0, 0, tela.width, tela.height)
    contexto.drawImage(imagem, 0, 0, tela.width, tela.height)
    for (const qualidade of [.86, .7, .52, .4]) {
      const jpg = await new Promise<Blob | null>(fim => tela.toBlob(fim, 'image/jpeg', qualidade))
      if (jpg && jpg.size <= limite) return ler(jpg)
    }
    throw new Error('As fotos ficaram grandes. Escolha menos páginas por vez.')
  } finally {
    imagem.close()
    tela.width = 0
  }
}

export async function preparar(arquivos: File[]) {
  if (!arquivos.length || arquivos.length > MAX_FOTOS) throw new Error('Escolha até cinco fotos ou um PDF.')
  const primeiro = arquivos[0]
  if (primeiro.type === 'application/pdf' && arquivos.length === 1) {
    if (primeiro.size > LIMITE) throw new Error('Escolha um PDF de até 3 MB.')
    if (!(await primeiro.slice(0, 5).text()).startsWith('%PDF-')) throw new Error('Escolha um PDF válido.')
    return [await ler(primeiro)]
  }
  const fotos: string[] = []
  for (const foto of arquivos) {
    if (!foto.type.startsWith('image/')) throw new Error('Escolha apenas fotos ou um único PDF.')
    fotos.push(await comprimir(foto, LIMITE / arquivos.length))
  }
  return fotos
}
