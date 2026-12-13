import type { Carta, Pedido } from './modelos.js'
import { hoje } from '../servicos/calcularPrazo.js'

// MOCK: caso fictício, sem relação com o arquivo escolhido.
export function exemplo(): Carta {
  return {
    tipo: 'exigencia', beneficio: 'Aposentadoria por idade', numeroRequerimento: '0000000000',
    dataCarta: hoje(), confianca: 1, avisos: [],
    resumoSimples: 'O INSS precisa saber quando você saiu de um emprego. Essa data não aparece no seu cadastro de trabalho (CNIS).',
    motivo: 'Falta a data de saída no CNIS.',
    dadosPessoa: { nome: 'Pessoa de Exemplo', cpf: '000.000.000-00', cidade: 'Divinópolis' },
    documentos: [
      { nome: 'Carteira de trabalho', porQue: 'Mostra quando o contrato terminou.',
        ondeConseguir: 'Veja a página do contrato na carteira física ou digital.', obrigatorio: true },
      { nome: 'Termo de rescisão', porQue: 'Ajuda a confirmar a data de saída.',
        ondeConseguir: 'Peça uma cópia à empresa onde trabalhou.', obrigatorio: false },
      { nome: 'Declaração da empresa', porQue: 'Pode esclarecer uma data que ficou em branco.',
        ondeConseguir: 'Peça ao setor de pessoal as datas de entrada e saída.', obrigatorio: false },
    ],
  }
}

// MOCK: gera uma minuta de exemplo apenas com os dados informados.
export function minuta({ carta, dados: d, marcados }: Pedido) {
  const recurso = carta.tipo === 'negativa'
  const anexos = carta.documentos.flatMap((doc, i) =>
    marcados.includes(i) ? [doc.nome + ' — ' + doc.porQue] : [])
  const linhas = anexos.map((item, i) => (i + 1) + '. ' + item)
  return [
    recurso ? 'RECURSO ORDINÁRIO' : 'RESPOSTA À EXIGÊNCIA',
    'EXEMPLO FICTÍCIO — NÃO PROTOCOLAR',
    recurso ? 'À Junta de Recursos do CRPS' : 'Ao Instituto Nacional do Seguro Social',
    'Nome: ' + (d.nome || '[preencher: nome]') + '\nCPF: ' + (d.cpf || '[preencher: CPF]') +
    '\nRequerimento: ' + (d.numeroRequerimento || '[preencher: protocolo]') +
    '\nBenefício: ' + (d.beneficio || '[preencher: benefício]'),
    recurso ? 'Recorro da decisão que negou o pedido pelo seguinte motivo: ' + (carta.motivo || '[preencher: motivo]') :
      'Venho cumprir a exigência referente ao pedido acima. ' + (carta.motivo || '[preencher: pedido do INSS]'),
    d.explicacao || (recurso ? '[preencher: fatos e razões para mudar a decisão]' : ''),
    'Documentos a anexar:\n' + (linhas.join('\n') || '[preencher: documentos e o que comprovam]'),
    recurso ? 'Peço a reforma da decisão e a concessão do benefício.' : 'Peço a análise dos documentos e a continuidade do pedido.',
    (d.cidade || '[preencher: cidade]') + ', [preencher: data].',
    '[preencher: assinatura]',
  ].filter(Boolean).join('\n\n')
}
