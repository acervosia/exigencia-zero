import { z } from 'zod'
const curto = z.string().trim().max(240)
const detalhe = z.string().trim().min(1).max(800)
export const analise = z.object({
  tipo: z.enum(['exigencia', 'negativa', 'outro']),
  beneficio: curto, numeroRequerimento: curto, dataCarta: z.union([z.iso.date(), z.literal('')]),
  resumoSimples: detalhe.refine(s => s.split(/[.!?]+(?:\s|$)/).filter(Boolean).length <= 3),
  motivo: z.string().max(1200),
  documentos: z.array(z.object({
    nome: curto.min(1), porQue: detalhe, ondeConseguir: detalhe, obrigatorio: z.boolean(),
  })).max(25),
  dadosPessoa: z.object({ nome: curto, cpf: curto, cidade: curto.optional().default('') }),
  confianca: z.number().min(0).max(1), avisos: z.array(curto).max(8),
})
export const dados = z.object({
  nome: curto, cpf: curto, cidade: curto, beneficio: curto, numeroRequerimento: curto,
  explicacao: z.string().trim().max(1500),
})
export const pedido = z.object({
  carta: analise, dados, marcados: z.array(z.number().int().nonnegative()).max(25),
}).refine(p => p.carta.tipo !== 'outro' && p.marcados.every(i => i < p.carta.documentos.length))
export const redacao = z.object({ texto: z.string().trim().min(20).max(20000) })
export const casoAtual = z.object({
  ...pedido.shape, etapa: z.enum(['resultado', 'confirmar', 'pronto']),
  data: z.union([z.iso.date(), z.literal('')]), eletronica: z.boolean(), exemplo: z.boolean(),
  texto: z.string().max(20000), entendeu: z.enum(['Sim','Não']).optional(),
}).refine(c => c.carta.tipo !== 'outro' && (c.etapa !== 'pronto' || c.texto.trim().length >= 20))

export type Carta = z.infer<typeof analise>
export type Pedido = z.infer<typeof pedido>
export type Caso = z.infer<typeof casoAtual>
export type Propriedades = { caso: Caso, mudar: (campos: Partial<Caso>) => void }
