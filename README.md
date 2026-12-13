# Exigência Zero

Entenda a carta do INSS e prepare uma resposta ou um recurso. Aplicativo independente, sem vínculo com o INSS. O envio oficial continua com você.

[Ver as cinco telas no celular e no computador](entrega/prints/) · [Mapa do projeto](MAPA.md) · [Próximos passos](PROXIMOS-PASSOS.md)

## Testar no computador

Use o Node.js 24 e o npm. Na pasta do projeto, execute `npm ci` e depois `npm run dev`. Abra o endereço indicado no terminal.

1. Toque em **Testar com uma carta de exemplo**. Se preferir, escolha uma foto ou um PDF de teste.
2. Ajuste a data, marque os documentos que vai anexar e monte a resposta.
3. Confira os dados e toque em **Já paguei, liberar documento**. Não faça transferências.
4. Copie ou baixe o PDF e veja os passos para o Meu INSS. Não protocole o exemplo.
5. **Começar de novo** apaga o caso deste navegador. Arquivos baixados e texto copiado ficam fora do aplicativo.

## O que é simulado

- `// MOCK:` Sem chave ou com o Vite local, a análise mostra uma exigência fictícia sobre a carteira de trabalho. A minuta traz um aviso.
- `// MOCK:` Chave Pix e contato de atendimento fictícios. A confirmação não verifica pagamentos. O link de compartilhamento do texto abre o WhatsApp com a escolha do contato.
- `// MOCK:` Os eventos são contados no console. As respostas da pesquisa ficam no aparelho.

## Conferir

- `npm test` verifica as funções, prazos e regras com dados fictícios.
- `npm run build` confere tipos e gera a versão de produção.
- `npm run conferir` usa o Chrome instalado e a versão compilada. Atualiza os dez prints e testa o fluxo sem enviar mensagens. Para Edge, use `NAVEGADOR=msedge`.
- `npm run preview` abre a versão compilada localmente. Para instalar no Android, use o Chrome em uma URL HTTPS e selecione a opção de instalação.

## Configurar a IA na Vercel

1. Abra [Novo projeto](https://vercel.com/new) e importe `acervosia/exigencia-zero`.
2. Confira se o framework detectado é Vite. Mantenha a pasta raiz.
3. Em **Environment Variables**, cadastre `AI_PROVIDER`, `AI_API_KEY` e `AI_MODEL` conforme [.env.example](.env.example). Para demonstração, deixe a chave vazia.
4. Clique em **Deploy** quando quiser publicar. Antes de liberar o serviço com IA, revise as [pendências de produção](PROXIMOS-PASSOS.md). A chave é sempre privada e fica só na configuração do servidor.

Com IA ativa, a carta e os dados necessários são processados pela OpenAI. O app não grava arquivos nem casos em banco. O provedor tem [regras próprias de retenção](https://platform.openai.com/docs/guides/your-data). Use documentos fictícios até validar privacidade e precisão.
