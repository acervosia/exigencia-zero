$mvp

Continue apenas no projeto Exigência Zero (acervosia/exigencia-zero), na Worktree deste repositório. Leia MAPA.md e ESTADO.md antes do BRIEF.md. Preserve o briefing e as referências. PLAN.md, MAPA.md, ESTADO.md e DECISOES.md já existem. Atualize-os ao avançar, sem recomeçar o planejamento.

Construa o MVP do "Exigência Zero" seguindo o BRIEF.md da raiz.
Plano já aprovado; não refaça brainstorm. Nunca pare para perguntar: na dúvida, escolha o mais simples, registre em DECISOES.md e siga.

LEIA PRIMEIRO
- BRIEF.md (fonte da verdade: fluxo, 5 telas, regras do INSS confirmadas, direção visual, validação).
- referencias/ (5 prints .webp do Mobbin). Siga a camada A/B delas (fluxo, estrutura, padrão de interação) e troque toda a camada C (identidade). Crie referencias/ADAPTACAO.md como a skill pede.

STACK (não trocar)
- Vite + React + TypeScript + Tailwind. PWA mobile-first (manifest, ícones, service worker com o app shell; instalável no Android).
- Fonte Atkinson Hyperlegible, ícones lucide-react, tokens em src/estilo/tokens.css com as cores do BRIEF.
- PDF gerado no aparelho (jsPDF). Estado do caso atual só em localStorage (com try/catch) + botão "Começar de novo".

IA (regra de segurança)
- IA só por função no servidor: api/analisar.ts e api/redigir.ts (Vercel Functions, Node). Nunca chave no front, nunca VITE_ com segredo.
- Configuração por .env: AI_PROVIDER, AI_API_KEY, AI_MODEL. Crie .env.example documentado (para que serve cada variável e onde configurar na Vercel). .env no .gitignore.
- api/analisar recebe imagem(ns) ou PDF (comprimir a foto no aparelho antes de enviar, máx. ~4 MB) e devolve o JSON descrito no BRIEF, validado com zod. api/redigir devolve a resposta à exigência OU o recurso ordinário.
- Prompts da IA num arquivo próprio (api/_prompts/), com as "Regras do INSS confirmadas" do BRIEF embutidas. Proibido inventar fatos, datas ou leis; o que faltar vira "[preencher: ...]".
- Sem chave (ou se /api não responder em dev): devolver o caso de exemplo do BRIEF. Marque com // MOCK: tudo que for simulado (IA sem chave, Pix, "Já paguei", métricas).
- Prazo: calcular a data final no aparelho (ciência + 30 dias corridos; se a carta veio pelo Meu INSS, ciência = disponibilização + 5 dias), mostrar como estimativa e mandar conferir no Meu INSS.

ORGANIZAÇÃO
- Arquivos com menos de 200 linhas; nomes de pastas, arquivos, componentes e funções em português (ex.: src/telas/TelaInicio.tsx, src/servicos/calcularPrazo.ts).
- Crie e mantenha: PLAN.md (tarefas pequenas, marcando o que terminou), MAPA.md (raiz + 1 linha por pasta/arquivo importante), DECISOES.md, PROXIMOS-PASSOS.md (tudo que foi cortado + o que falta para produção).
- Constantes de negócio num só lugar: src/config.ts (PRECO = "R$ 19,90", CHAVE_PIX, WHATSAPP_NUMERO, com valores de exemplo // MOCK).
- Microcópia: português simples, "você", frases curtas, sem juridiquês na tela. Na tela inicial: "Não somos o INSS".

CONFERÊNCIA (obrigatória antes de entregar)
- npm run build passando, sem erro de TypeScript.
- Rode o app e percorra o fluxo inteiro com o caso MOCK: início → lendo → o que o INSS quer → confirme e libere → documento pronto (copiar, baixar PDF, WhatsApp).
- Tire prints de todas as telas em 390px e 1280px e salve em entrega/prints/ (ex.: 1-inicio-390.png). Confira em cada print: nada cortado, sem rolagem horizontal, botões principais visíveis, contraste legível. Corrija e tire de novo se precisar.
- Faça o teste lado a lado da skill (nem cópia, nem perda) e registre o resultado em referencias/ADAPTACAO.md.

PUBLICAR NO GITHUB
- Commits pequenos e claros durante o trabalho.
- O repositório acervosia/exigencia-zero já existe. Confira o origin, preserve a visibilidade e use o histórico atual. Não crie repositório, remoto ou projeto paralelo.
- Ao concluir o MVP e os testes, confira que não há .env, segredos ou dados pessoais no envio. Para a publicação autorizada, use git push origin HEAD:main sem forçar. Se houver divergência ou faltar acesso, mantenha os commits locais e registre a pendência e os próximos passos em PROXIMOS-PASSOS.md.

RESPOSTA FINAL (curta)
1. O que foi construído e o que está // MOCK.
2. Link do repositório (ou os comandos pendentes).
3. Passo a passo para importar na Vercel: vercel.com/new → Import do repositório acervosia/exigencia-zero → Framework Vite (detectado) → em Environment Variables, adicionar AI_PROVIDER, AI_API_KEY e AI_MODEL conforme o .env.example → Deploy.
4. Lista dos prints em entrega/prints/.
