export function hoje() {
  const agora = new Date()
  return new Date(agora.getTime() - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function calcularPrazo(data: string, eletronica: boolean, referencia = hoje()) {
  if (!data) return null
  const dia = 86400000
  const inicio = Date.parse(data)
  if (!Number.isFinite(inicio)) return null
  const fim = inicio + (eletronica ? 35 : 30) * dia
  const dias = Math.round((fim - Date.parse(referencia)) / dia)
  const final = new Date(fim).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
  return { final, dias }
}
