# BRIEF — Exigência Zero (MVP)

## Nome
Exigência Zero. Frase de apoio: "Entenda a carta do INSS e responda você mesmo."

## Problema
Quem pede aposentadoria, BPC/LOAS ou auxílio recebe uma carta de exigência ou de negativa escrita em "INSSês". A pessoa não entende o que foi pedido, perde o prazo de 30 dias ou paga caro a um atravessador para fazer algo gratuito e possível pelo Meu INSS. Ferramentas que existem hoje (ex.: LegJur) são para advogados, não para o segurado.

## Quem usa (e quem paga)
- Usa: segurado (ou um parente que ajuda), em geral 50+ anos, celular Android simples, pouca intimidade com apps, muitas vezes sem renda enquanto espera o benefício.
- Paga (hipótese a validar): o próprio segurado, R$ 19,90 por documento pronto, via Pix. Explicação + lista de documentos são grátis; só o documento final é pago.
- Hipóteses futuras (fora do MVP): parceria com sindicatos/associações de aposentados (licença por associado) ou % do benefício atrasado.
- Preço e chave Pix ficam numa constante de configuração para trocar sem mexer no resto.

## Fluxo principal
1. Pessoa abre o app e envia a carta (foto, PDF ou câmera).
2. IA lê a carta e identifica: tipo (exigência ou negativa), benefício, nº do requerimento/protocolo, data, o que foi pedido/motivo da negativa.
3. App mostra, em linguagem simples: o que o INSS quer, o prazo (com data final calculada) e a lista de documentos que faltam (marcar o que já tem).
4. Pessoa confere seus dados e libera o documento (Pix ou WhatsApp).
5. App entrega a resposta à exigência OU o recurso ordinário pronto (copiar, baixar PDF, mandar no WhatsApp) + passo a passo de como protocolar no Meu INSS.

## Telas (máx. 5)
1. **Início** — promessa em 1 frase, botão grande "Enviar a carta do INSS" (abre opções: tirar foto / escolher foto / escolher PDF), aviso curto de privacidade ("a carta não fica guardada em servidor") e "Não somos o INSS". Ref.: `referencias/01-enviar-whatsapp-escolher-documento.webp` (folha de opções embaixo).
2. **Lendo sua carta** — carregamento calmo com 3 etapas que avançam ("Lendo a carta", "Entendendo o pedido", "Separando os documentos"). Se a foto estiver ilegível, pedir nova foto com dica. Ref.: `referencias/02-analisando-docusign.webp`.
3. **O que o INSS quer** — selo do tipo (Exigência / Negativa); resumo em até 3 frases; cartão de prazo ("Você tem até 12/01/2027" + dias restantes; campo "Quando você viu a carta?" para recalcular); checklist de documentos (cada item: nome, por que o INSS pede, onde conseguir; toque marca "já tenho"). Botão "Montar minha resposta". Ref. principal: `referencias/03-resultado-turo-proximos-passos.webp` (prazo + lista com "Obrigatório"); apoio: `referencias/03b-resultado-starling-o-que-precisa.webp`.
4. **Confirme e libere** — campos preenchidos pela IA e editáveis (nome, CPF, nº do requerimento, benefício, cidade); 1 campo opcional "Quer explicar algo ao INSS com suas palavras?". Bloco de pagamento: valor, botão "Pagar com Pix" (copia chave/código e abre instruções) e "Falar no WhatsApp". Botão "Já paguei, liberar documento". 
5. **Seu documento está pronto** — prévia do texto (resposta à exigência ou recurso), botões Copiar / Baixar PDF / Enviar no WhatsApp; abaixo, passo a passo numerado do Meu INSS para o caso (exigência ou recurso) + lista final do que anexar. Ref.: `referencias/04-documento-pronto-docusign-preview.webp`.

Sem login, sem perfil, sem configurações, sem histórico de casos. O caso atual fica só no aparelho (localStorage) para não perder se fechar o app; botão discreto "Começar de novo" apaga.

## O que a IA faz
Duas chamadas, sempre por função no servidor (pasta `api/` da Vercel), nunca com chave no front:
- `api/analisar` — recebe imagem(ns)/PDF, devolve JSON validado: `tipo` (exigencia|negativa|outro), `beneficio`, `numeroRequerimento`, `dataCarta`, `resumoSimples` (≤ 3 frases, 6ª série), `motivo`, `documentos[]` {nome, porQue, ondeConseguir, obrigatorio}, `dadosPessoa` {nome, cpf}, `confianca`, `avisos[]` (ex.: foto ruim, carta não é do INSS).
- `api/redigir` — recebe o JSON + dados confirmados, devolve o texto: (a) **Resposta à exigência**: identificação, nº do requerimento, "venho cumprir a exigência", lista numerada dos documentos anexados ligada a cada item pedido; ou (b) **Recurso ordinário**: identificação, decisão recorrida, razões em linguagem clara (fatos + por que a decisão deve mudar + provas anexadas), pedido de reforma e concessão. Sem inventar fatos, datas ou leis; o que faltar vira "[preencher: ...]".
- Regras da IA: português simples; nunca prometer resultado; citar a base legal só das regras confirmadas abaixo; se não for carta do INSS, dizer isso.
- Sem chave configurada (ou em dev), as duas funções devolvem um caso de exemplo // MOCK (exigência de aposentadoria por idade com vínculo sem data de saída no CNIS) para o app funcionar de ponta a ponta.

## Regras do INSS confirmadas (usar no app e no prompt da IA)
- **Prazo da exigência:** 30 dias corridos para cumprir, contados da ciência (Portaria INSS nº 16/2022: carta de exigência com prazo de 30 dias corridos; quando emitida por meio eletrônico, a ciência é presumida 5 dias após a disponibilização). Mostrar a data como estimativa e mandar conferir a data exata no Meu INSS. Dá para pedir prorrogação. Se não cumprir, o processo é concluído (normalmente negado).
- **Prazo do recurso:** 30 dias corridos da ciência da decisão (Decreto 3.048/1999, art. 305, §1º; gov.br "Apresentar recurso ordinário (inicial)"). Gratuito, sem advogado. Julga a Junta de Recursos do CRPS. Se perder o prazo, o caminho é um novo requerimento. Negativa de perícia (auxílio por incapacidade) também tem recurso em 30 dias.
- **Como cumprir exigência no Meu INSS:** entrar com gov.br → "Cumprimento de exigência" → tocar no protocolo → responder que está cumprindo → anexar os arquivos no "+" → Avançar → Finalizar. Preferir PDF; documento com várias páginas em um único PDF. INSS não recebe documento por e-mail. Alternativa: ligar 135 e agendar atendimento na agência.
- **Como recorrer no Meu INSS:** entrar com gov.br → "Do que você precisa?" → digitar "Recurso ordinário" → escolher o serviço e seguir; anexar RG/CPF, razões do recurso por escrito (o documento do app) e as provas. Acompanhar em "Consultar Pedidos". Resposta média: 30 dias.
- **Exigências mais comuns (base do checklist):** vínculo no CNIS sem data de saída ou sem salários (CTPS, rescisão, contracheques, declaração da empresa); contribuição em atraso/extemporânea; atividade rural (autodeclaração do segurado especial no Meu INSS + notas, contratos, documentos do sindicato/INCRA); BPC/LOAS (CadÚnico atualizado, renda da família, laudos); pensão por morte (certidão de óbito, prova de dependência/união estável); atividade especial (PPP, LTCAT); incapacidade (laudos e exames recentes com CID); divergência de dados pessoais (documento com nome/data corretos); procuração ou termo de representação quando outra pessoa faz o pedido.

## Dados/integrações
- IA: um provedor com visão (imagem + PDF), configurado por `.env` (`AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`). Real quando houver chave; // MOCK sem chave.
- Pagamento: // MOCK — botão copia a chave Pix da constante e "Já paguei" libera na confiança (sem verificação). WhatsApp: link `wa.me` com mensagem pronta (número na constante).
- PDF: gerado no aparelho.
- Armazenamento: só localStorage do caso atual. Nada em servidor, nenhum banco.
- Métricas: contador simples de eventos no console + `// MOCK` para futura ferramenta (ver "Como vamos validar").

## Fora do escopo
Login/contas, histórico de vários casos, integração real com Meu INSS/gov.br, protocolo automático, verificação automática de Pix, painel de sindicato, cálculo de tempo de contribuição, ação judicial, chat com IA, notificações de prazo, app de loja.

## Referências
Pasta `referencias/` (prints do Mobbin):
- `01-enviar-whatsapp-escolher-documento.webp` — WhatsApp: folha "escolher documento" (arquivos / foto / escanear). Tela 1.
- `02-analisando-docusign.webp` — Docusign: carregamento simples com ícone de documento e uma frase. Tela 2.
- `03-resultado-turo-proximos-passos.webp` — Turo: "Próximos passos", prazo em destaque e lista com "Obrigatório". Tela 3 (principal).
- `03b-resultado-starling-o-que-precisa.webp` — Starling: "o que você vai precisar" em listas curtas. Tela 3 (apoio).
- `04-documento-pronto-docusign-preview.webp` — Docusign: prévia do documento + botão Compartilhar fixo embaixo. Tela 5.

Direção visual (proposta, Fernando refina):
- Minimalista, papel e tinta: fundo off-white quente (#F7F5F0), texto quase preto (#1C1B19), um acento verde-musgo (#2F5D50); âmbar só para prazo (#B45309); vermelho só para prazo vencido.
- Nada de azul gov.br, brasão ou "oficial": o app não pode parecer o INSS.
- Fonte Atkinson Hyperlegible (feita para baixa visão), corpo 18px, títulos 26–30px, botões com 56px de altura, alvo de toque ≥ 48px, contraste AA.
- Sem gradiente, sem emoji, sem ilustração genérica de IA, sem sombras pesadas; ícones de traço fino (lucide).
- Linguagem: "você", frases curtas, zero juridiquês na tela (termos técnicos só dentro do documento gerado).

## Como vamos validar
- Testar com 20 segurados reais (grupos de Facebook/WhatsApp de aposentados e BPC, sindicatos de Divinópolis).
- Métricas do funil: enviou carta → viu explicação → chegou em "Confirme e libere" → tocou em Pagar → tocou em "Já paguei" → baixou/compartilhou o documento.
- Sinal de sucesso: ≥ 60% entendem a carta sem ajuda (pergunta no fim: "Entendeu o que o INSS pediu? Sim/Não") e ≥ 15% dos que veem o preço pagam.
- Perguntar a 5 sindicatos/associações se pagariam por associado.
