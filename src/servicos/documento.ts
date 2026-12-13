export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    return false
  }
}

export async function baixar(texto: string) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF()
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(12)
  let y = 24
  for (const paragrafo of texto.split('\n')) {
    const linhas = pdf.splitTextToSize(paragrafo || ' ', 166) as string[]
    for (const linha of linhas) {
      if (y > 272) { pdf.addPage(); y = 24 }
      pdf.text(linha, 22, y)
      y += 6
    }
  }
  pdf.save('documento-inss.pdf')
}

export function whatsapp(texto: string, numero = '') {
  return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto)
}
