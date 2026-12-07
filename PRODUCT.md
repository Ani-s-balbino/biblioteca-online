# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Users
Leitores em geral que querem emprestar e ler livros, físicos, digitais, audiolivros ou em braile, pelo celular. A acessibilidade é diferencial para todos, e o app é usado com TalkBack por quem precisa dele. Uso principal: emprestar, acompanhar empréstimos e participar de clubes de leitura.

## Product Purpose
Biblioteca Online é um app de biblioteca que empresta livros e organiza a leitura. Foi feito como trabalho de conclusão do curso Técnico em Análise e Desenvolvimento de Sistemas do IFSULDEMINAS (Instituto Federal do Sul de Minas Gerais). A entrega exigia especificação e código. Também serve de peça de portfólio. Sucesso: a apresentação do TCC e o portfólio mostram um app acessível, completo e bonito, com fluxos que funcionam sem servidor.

## Positioning
Biblioteca acessível para leitura, com dados guardados no próprio celular, sem servidor, e com livros digitais, audiolivros e braile no mesmo catálogo. O cadastro e todas as telas são feitos para o leitor de tela do aparelho (TalkBack).

## Operating Context
- Uso no celular Android, com TalkBack ou sem leitor de tela.
- Dados (contas, empréstimos, lista, resenhas, mensagens) ficam no aparelho. Não há servidor.
- Consulta de CEP (ViaCEP) e de cidades (IBGE) exige internet. Sem internet, a cidade vira campo de texto.
- Chats de clube e de suporte são simulados.
- Apresentação do TCC: a banca ou o portfólio vê o app e a tela de apresentação do projeto.

## Stack
React Native com Expo (SDK 58) em JavaScript, Jest e Playwright para testes. Dados em AsyncStorage.

## Capabilities and Constraints
- Cadastro em 7 etapas, login, Home com carrosséis e clubes, detalhes do livro, empréstimo, Minha Biblioteca, clube com agenda e chat, perfil, termos, suporte para pessoas com deficiência e ajuda.
- Idioma: português (pt-BR).
- Sem backend: nada é enviado para outro lugar, exceto as consultas de CEP e de cidades.
- Termos: 1 semana a 3 meses de empréstimo, em 6 posições fixas.
- Ainda não definido: nome e contatos reais de suporte (estão em app/src/config.js com valores de exemplo).

## Brand Commitments
- Nome: Biblioteca Online.
- Tom: convidativo e aconchegante. Acolhedor, sem infantilizar.
- Imagem de capa: menina negra, de cabelos cacheados, sentada em uma biblioteca lendo um livro. O arquivo ainda não foi fornecido ao projeto.
- Paleta de origem: Azul Primário #1565C0, Azul Secundário #1459A8, Verde de Ação #1B5E20, Vermelho de Erro #D32F2F. Os contrastes foram verificados (ver a especificação).

## Evidence on Hand
- Especificação refinada: Especificacao-refinada.md (na pasta acima do app).
- PDF de desenhos de tela (revisão de dezembro de 2026): docs/Biblioteca Online - Desenhos de Tela (revisao 2026-12).pdf.
- Testes: 81 testes Jest e 4 testes de navegador (Playwright).
- Ausente: fotos reais de livros (as capas são ilustrações geradas no app), sinopses reais, depoimentos, dados de uso e a imagem de capa descrita acima.

## Product Principles
1. Acessível desde o primeiro toque: cada fluxo funciona com leitor de tela e com teclado.
2. Simples de entender em voz alta: frases curtas, nomes completos nos botões, sem depender de cor ou posição.
3. Sem servidor no caminho: o que o usuário faz fica no próprio aparelho.
4. Acolhedor de verdade: o app é gentil com quem lê, sem perder clareza.

## Accessibility & Inclusion
Todos os fluxos precisam funcionar com TalkBack e com teclado. Contraste mínimo WCAG 2.1 AA (texto 4,5:1; interface 3:1). Textos sempre em frase, sem depender de posição ("acima", "abaixo"). Capas com texto alternativo. Nenhuma animação automática sem controle.
