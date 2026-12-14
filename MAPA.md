# Exigência Zero — mapa

- [ESTADO.md](ESTADO.md) — ponto de retomada do projeto.
- [PROMPT-CODEX.md](PROMPT-CODEX.md) — instruções de construção, verificação e entrega.
- [PLAN.md](PLAN.md) — etapas do MVP e meta de validação.
- [DECISOES.md](DECISOES.md) — origem do plano e ajustes de preparação.
- [BRIEF.md](BRIEF.md) — escopo aprovado, telas e critérios de validação.
- [MAPA.md](MAPA.md) — índice da pasta.
- `.gitignore` — arquivos excluídos do Git.
- [referencias/](referencias/) — material visual do projeto.

## Execução

- README.md — instruções de teste e configuração.
- PROXIMOS-PASSOS.md — validação, produção e cortes de escopo.
- .env.example — variáveis de servidor sem valores secretos.
- package.json — scripts e dependências.
- package-lock.json — versões fixadas pelo npm.
- tsconfig.json — verificação de tipos.
- vite.config.ts — compilação e lista de arquivos do cache.
- index.html — página de entrada.
- public/ — arquivos instaláveis.
- public/manifest.webmanifest — nome, cores e inicialização do aplicativo.
- public/icone-192.png — ícone pequeno.
- public/icone-512.png — ícone grande.

## Aplicativo

- src/ — código do aplicativo.
- src/inicio.tsx — navegação e retomada do caso.
- src/config.ts — preço, Pix, WhatsApp e limites.
- src/estilo/ — regras visuais.
- src/estilo/tokens.css — fonte, cores e medidas.
- src/estilo/base.css — estrutura, botões e janelas.
- src/estilo/entrada.css — início e leitura.
- src/estilo/caso.css — lista, campos, documento e ações fixas.
- src/componentes/ — partes compartilhadas e blocos das telas.
- src/componentes/Topo.tsx — ajuda, voltar e apagar.
- src/componentes/Janela.tsx — folha inferior ou janela.
- src/componentes/Carta.tsx — carta vetorial com dobra e trecho marcado.
- src/componentes/Prazo.tsx — data e estimativa.
- src/componentes/Protocolo.tsx — instruções, anexos e pesquisa final.
- src/telas/ — as cinco etapas.
- src/telas/Inicio.tsx — escolha da carta ou exemplo.
- src/telas/Leitura.tsx — progresso e nova tentativa.
- src/telas/Resultado.tsx — resumo e lista de documentos.
- src/telas/Confirmar.tsx — dados e pagamento de teste.
- src/telas/Pronto.tsx — prévia, cópia, PDF e WhatsApp.
- src/dados/ — modelos, exemplo e estado.
- src/dados/modelos.ts — tipos e validação com Zod.
- src/dados/exemplo.ts — caso fictício e minuta de demonstração.
- src/dados/armazenamento.ts — caso local e contadores.
- src/servicos/ — funções do aparelho.
- src/servicos/api.ts — acesso às funções e modo de exemplo.
- src/servicos/arquivos.ts — validação e compressão.
- src/servicos/cache.js — funcionamento sem conexão.
- src/servicos/calcularPrazo.ts — contagem de dias corridos.
- src/servicos/documento.ts — PDF, cópia e links.

## Servidor, testes e entrega

- api/ — funções Node na Vercel.
- api/analisar.ts — validação e análise da carta.
- api/redigir.ts — resposta ou recurso.
- api/_prompts/ — instruções privadas do servidor e integração.
- api/_prompts/regras.ts — regras e instruções das duas tarefas.
- api/_prompts/servidor.ts — consulta ao provedor e tratamento das requisições.
- testes/ — verificação com dados fictícios.
- testes/regras.test.ts — prazos, modelos e anexos.
- testes/funcoes.test.ts — funções com provedor simulado.
- testes/navegador.ts — fluxo, persistência, exportação e capturas.
- testes/estados.ts — armazenamento, erros, recuperação e negativa.
- entrega/prints/ — capturas atuais em 320, 390 e 1280 px e histórico da Vercel.
- 1-inicio — entrada e envio.
- 2-leitura — progresso.
- 3-resultado — prazo e documentos.
- 4-confirmar — dados e liberação.
- 5-documento — prévia e instruções.
- envio — folha de escolha do arquivo nas três larguras.
- armazenamento — aviso de falha e opção de limpeza nas três larguras.
- falha-leitura-390.png — erro de leitura e ação para escolher outra carta.

## Referências

- referencias/ADAPTACAO.md — decisões por tela e comparação final.
- referencias/visual-mobbin.webp — referência local de identidade visual, ignorada pelo Git.

- [01-enviar-whatsapp-escolher-documento.webp](referencias/01-enviar-whatsapp-escolher-documento.webp) — Escolher o documento.
- [02-analisando-docusign.webp](referencias/02-analisando-docusign.webp) — Progresso da análise.
- [03-resultado-turo-proximos-passos.webp](referencias/03-resultado-turo-proximos-passos.webp) — Resultado e próximos passos.
- [03b-resultado-starling-o-que-precisa.webp](referencias/03b-resultado-starling-o-que-precisa.webp) — Lista do que falta.
- [04-documento-pronto-docusign-preview.webp](referencias/04-documento-pronto-docusign-preview.webp) — Prévia do documento.

- entrega/prints/vercel-390.png e vercel-1280.png — entrada publicada no celular e no computador.
