# Exigência Zero — decisões de preparação

## 13 de dezembro de 2026

- O [briefing](BRIEF.md) e as referências da versão `144df4e` permanecem como base aprovada. O plano organiza o trabalho pendente em uma lista de tarefas.
- O [prompt](PROMPT-CODEX.md) veio da conversa “Exigência Zero: MVP com IA” no Claude. A conversa “Ideias de apps com IA” atualizou a etapa de publicação depois que o repositório foi criado.
- Usar somente [acervosia/exigencia-zero](https://github.com/acervosia/exigencia-zero). O Git local já acessa a branch `main` pelo remoto `origin`. O repositório já é público.
- Iniciar pelo Codex em Worktree a partir da `main` local para incluir a preparação sem alterar a pasta original durante a construção. Executar um MVP por vez para poupar memória.
- A construção, os testes e a publicação estão previstos para a execução do prompt. Nenhuma integração foi ativada nesta etapa.

## Execução do MVP

- A Worktree partiu da main local preparada. Preservamos o briefing, o prompt e as cinco referências. A comparação por tela está em [ADAPTACAO.md](referencias/ADAPTACAO.md).
- O celular tem uma coluna. O computador mostra dois blocos lado a lado. Os títulos internos têm 30 px e a abertura ganha destaque no computador. Ícones, envelope e textos são próprios.
- Até cinco fotos comprimidas em sequência ou um PDF de 3 MB. Em base64 são cerca de 4 MB, com espaço para o restante do pedido.
- A data da carta não comprova quando ela foi vista. Pedimos a data ao usuário. Se optar pela disponibilização no Meu INSS, somamos 5 dias e depois 30. O exemplo usa hoje. Sempre conferir no serviço oficial.
- Usamos OpenAI pela API Responses com armazenamento de resposta desativado. Uma consulta sem arquivo verifica se há IA ativa. Sem chave, o exemplo roda no aparelho. Não há banco nem chaves no cliente.
- A IA marca como incerta uma leitura abaixo de 0,5 de confiança. A interface pede nova foto. Só os itens marcados entram na minuta como anexos.
- O caso fica no navegador, sem guardar os arquivos originais. O cache contém somente arquivos públicos do aplicativo. A liberação é demonstrativa e o compartilhamento pede confirmação.
- O teste usa Chrome local com Playwright, inclusive sem conexão. O navegador embutido estava indisponível. Os prints aumentam a altura para enquadrar páginas longas sem mudar a largura. O arquivo de dependências é gerado pelo npm.
- Para preservar a privacidade do autor da preparação local, os commits públicos mantêm a ordem e os arquivos, com identificação genérica do repositório e e-mail protegido. O GitHub mantém o histórico público anterior. A main local mantém os commits originais e avança por fast-forward. As árvores devem ser iguais, embora os identificadores sejam diferentes.

## Revisão do armazenamento

- Se a leitura ou validação falhar, o app preserva o registro original e mantém novos casos só na sessão. A limpeza explícita libera a gravação no aparelho. Abrir o app ou voltar durante a leitura da carta não altera o armazenamento.

## Publicação de 14/12/2026

A prévia usa o domínio público da Vercel com pedido de não indexação. Envio manual do app, sem referências locais, documentos de teste ou segredos. Os campos têm contraste reforçado e espaço para o foco do teclado. Não houve configuração de IA paga ou cobrança.

## Redesign de 14/12/2026

- Papel branco, cobalto como cor de ação e coral nos detalhes e alertas. A carta com dobra e marcação é a peça visual do app e inspira o novo ícone instalável.
- Manrope nos títulos e Atkinson Hyperlegible nos textos e campos para favorecer a leitura. As telas usam listas com divisórias, ações grandes e foco de teclado visível.
- O computador recebe composições assimétricas. O celular mantém a ordem natural do fluxo. O resultado separa resumo, prazo e lista. A última tela usa uma base azul clara para a prévia.
- O redesenho reutiliza a lógica, as etapas e a navegação existentes. As capturas da Vercel registram a versão anterior.
