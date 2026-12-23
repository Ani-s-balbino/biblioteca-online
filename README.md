# Biblioteca Online

Protótipo de aplicativo Android de biblioteca, desenvolvido como projeto de conclusão do curso Técnico em Análise e Desenvolvimento de Sistemas do IFSULDEMINAS. A experiência reúne fluxos demonstrativos para consultar livros, simular empréstimos, acompanhar uma biblioteca pessoal e participar de clubes de leitura.

O projeto foi concebido com acessibilidade desde o início, com atenção especial ao uso do TalkBack, à navegação por teclado, à ordem de leitura, aos nomes acessíveis dos controles e ao contraste.

> **Estado do projeto:** protótipo acadêmico e peça de portfólio. Não é uma biblioteca em operação e não possui backend. Contas, empréstimos, resenhas e mensagens ficam no armazenamento local do aplicativo; chats são simulados. As consultas de CEP e município usam serviços externos quando há conexão.

## Destaques

- **Acessibilidade:** fluxos projetados para funcionar com TalkBack e teclado, com textos compreensíveis em voz alta e sem depender exclusivamente de cor ou posição.
- **Fluxos demonstrativos:** login, cadastro em sete etapas, Home, detalhes de livros, empréstimo, Minha Biblioteca, clube literário, agenda, chat simulado, perfil, termos, suporte e ajuda.
- **Dados locais:** o aplicativo não tem servidor para autenticação, catálogo, empréstimos ou mensagens.
- **Testes:** 85 testes Jest e testes de navegador com Playwright. A autora executou o aplicativo em um aparelho Android com TalkBack e ele está funcionando; não há relatório com data, aparelho e resultado por tela. Os testes automatizados não substituem essa validação.

## Identidade visual

A paleta segue a direção compartilhada Ameixa e Cacau: papel marfim, ameixa como ação principal, rosa antigo e lavanda como acentos, cacau como apoio e verde/vermelho fechados para estados. A leitura continua priorizando superfícies quentes, texto escuro e alvos de toque de pelo menos 48 dp. A paleta é centralizada em `app/src/tema.js` e verificada por testes de contraste.

## Tecnologias

React Native com Expo SDK 58, JavaScript, Expo Router, AsyncStorage, Jest, Testing Library e Playwright.

## Como executar

O procedimento completo está no [README do aplicativo](app/README.md). Em resumo, dentro da pasta `app`:

```bash
npm install
npm run android
```

Para executar no navegador:

```bash
npm run web
```

## Documentação

- [Especificação refinada](Especificacao-refinada.md): objetivo de cada tela, ordem de leitura, nomes acessíveis, estados, erros e critérios de aceite.
- [Visão do produto](PRODUCT.md): público, propósito, princípios, limitações e compromissos de acessibilidade.
- [Desenhos de tela em PDF](docs/Biblioteca%20Online%20-%20Desenhos%20de%20Tela%20%28revisao%202026-12%29.pdf): revisão de dezembro de 2026, com 21 telas.
- [README do aplicativo](app/README.md): instalação, execução, testes, dados de demonstração e estrutura do código.
- [Política de segurança](SECURITY.md): como relatar vulnerabilidades.

## Estrutura

- `README.md`: visão geral do protótipo.
- `PRODUCT.md`: propósito, público e compromissos do produto.
- `Especificacao-refinada.md`: requisitos e critérios por tela.
- `app/`: código React Native e Expo, testes e README de execução.
- `docs/`: desenhos de tela em HTML e PDF.

## Licença

Código sob a licença [MIT](LICENSE). Consulte o arquivo para os termos completos.
