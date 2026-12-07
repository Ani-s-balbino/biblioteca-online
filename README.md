# Biblioteca Online

Aplicativo Android de biblioteca, acessível desde o primeiro toque. Com ele, a pessoa empresta livros físicos, digitais, audiolivros e em braile, acompanha os empréstimos e participa de clubes de leitura. Todas as telas foram pensadas para funcionar com o TalkBack, o leitor de tela do Android.

Projeto de conclusão do curso Técnico em Análise e Desenvolvimento de Sistemas do IFSULDEMINAS (Instituto Federal do Sul de Minas Gerais).

## Destaques

- **Acessibilidade em primeiro lugar**: todos os fluxos funcionam com leitor de tela e com teclado; contraste mínimo WCAG 2.1 AA; textos que fazem sentido em voz alta, sem depender de cor ou posição.
- **Sem servidor**: contas, empréstimos, resenhas e mensagens ficam salvos no próprio celular. Só a consulta de CEP (ViaCEP) e de cidades (IBGE) usa a internet.
- **Telas completas do protótipo**: login, cadastro em 7 etapas, Home com carrosséis, detalhes do livro, empréstimo, Minha Biblioteca, clube literário com agenda e chat, perfil, termos, suporte para pessoas com deficiência e ajuda.
- **Testado**: 81 testes de unidade (Jest) e testes de navegador (Playwright).

## Tecnologias

React Native com Expo (SDK 58), JavaScript, Expo Router, AsyncStorage, Jest, Testing Library e Playwright.

## Como rodar

O passo a passo completo, com o celular pelo cabo USB, está no [README do aplicativo](app/README.md). Em resumo, dentro da pasta `app`:

```bash
npm install
npm run android
```

## Documentação

- [Especificação refinada](Especificacao-refinada.md): cada tela com objetivo, elementos na ordem de leitura e critérios de aceite.
- [Visão do produto](PRODUCT.md): público, propósito, princípios e compromissos de acessibilidade.
- [Desenhos de tela em PDF](docs/) (revisão de dezembro de 2026), com as 21 telas.

## Estrutura

```text
app/        código do aplicativo (Expo / React Native) e testes
docs/       desenhos de tela (PDF e HTML)
```

## Licença

Código sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
