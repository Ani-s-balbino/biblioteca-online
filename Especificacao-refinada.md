# Biblioteca Online: especificação refinada (acessibilidade primeiro)

Revisão de "Protótipo do Aplicativo - Biblioteca Online" (docx) e de "Biblioteca Online - Desenhos de Tela" (PDF). Cada tela tem: objetivo, elementos na ordem de leitura do TalkBack, nome anunciado, papel, estados, erros e critérios de aceite. A ordem dos elementos é a ordem em que o leitor de tela lê a tela de cima para baixo.

## 0. Decisões do protótipo (já tomadas e aplicadas)

1. **Ícone de Ajuda:** ícone de interrogação, com o nome "Ajuda" para o leitor de tela.
2. **Livros físicos ou apenas digitais:** caixas de seleção que se excluem. Marcar uma desmarca a outra.
3. **Estado e Cidade:** dois seletores, primeiro o Estado e depois a Cidade. Com CEP de 8 números e internet, o CEP preenche Rua, Estado e Cidade. Sem internet, a Cidade vira campo de texto.
4. **Termos e Políticas:** aparece no cadastro, entre Regras de Empréstimo e Confirmação. Também pode ser aberta pelo Perfil, apenas para leitura.
5. **Minha Biblioteca:** mostra os empréstimos ativos, com botão Devolver, e a lista de livros salvos ("Minha lista").
6. **Sucesso do empréstimo:** a mensagem aparece na própria Tela de Empréstimo, sem abrir outra tela.
7. **Emojis:** não são usados. Confete, alerta, telefone, balão, e-mail e WhatsApp são ícones desenhados. O leitor de tela lê o nome do botão ou da mensagem.
8. **Azul Secundário:** `#1459A8`, com contraste de 6,4:1 sobre o Fundo Claro e 6,9:1 sobre branco. O `#1976D2` original ficava em 4,2:1 sobre o Fundo Claro, menos que 4,5:1.
9. **Tempo de empréstimo:** controle com 6 posições fixas (1 semana, 2 semanas, 3 semanas, 1 mês, 2 meses e 3 meses). Ajusta pelo gesto do TalkBack ou pelos botões Diminuir e Aumentar.
10. **Leitura em voz alta: removida.** O aplicativo não tem voz própria. Quem lê é o TalkBack do aparelho. A tela de Suporte orienta a ativar a leitura contínua do TalkBack, para ouvir um livro ou uma sinopse inteira.
11. **Capas:** toda capa tem texto alternativo com título, autor e gêneros. Dentro de um cartão clicável, o cartão lê título e autor.
12. **Sinopses:** são blocos de texto, nunca imagens. Por isso não precisam de texto alternativo separado. Isso é verificado por teste automatizado.
13. **Destaques do Clube Literário:** lista vertical de cartões, não carrossel, para que a leitura seja linear.
14. **Senha no cadastro:** "Mínimo de 6 caracteres" fica visível junto ao campo Senha.
15. **Livro em braile:** é formato físico e usa o mesmo estoque dos livros físicos.

## 0.1 Sistema visual premium (revisão 2026-12)

Esta seção define os tokens do aplicativo em três camadas: primitivos (valores brutos), semânticos (função) e de componente (uso). O arquivo `app/src/tema.js` é a fonte única dos valores.

**Cores semânticas**

| Função | Token | Valor | Contraste verificado |
|---|---|---|---|
| Ação principal | `primario` | `#1565C0` | 5,75:1 com texto branco |
| Link e ação secundária | `secundario` | `#1459A8` | 6,37:1 sobre `#F5F5F5`; 6,94:1 sobre branco |
| Confirmação | `sucesso` | `#1B5E20` | 7,87:1 com texto branco |
| Erro e saída | `erro` | `#D32F2F` | 4,98:1 com texto branco; 4,57:1 sobre `#F5F5F5` |
| Fundo | `fundo` | `#F5F5F5` | base |
| Texto | `texto` / `textoSecundario` | `#212121` / `#616161` | 14,77:1 / 5,68:1 sobre `#F5F5F5` |
| Contorno de campo | `borda` | `#757575` | 4,61:1 sobre branco (mínimo 3:1) |

**Escala de espaço (múltiplos de 4):** 4, 8, 16, 24 e 32 pt. Nenhum espaço fora dessa escala.

**Raios:** 8 pt para campos pequenos, 12 pt para botões e 16 pt para cartões.

**Tipografia:** corpo em 17 pt (mínimo 16 pt, legível com baixa visão), títulos de tela em 22 pt em negrito, rótulos em 15 pt. Entrelinha de 1,5 no texto corrido. Nenhum texto de conteúdo em caixa-alta.

**Elevação:** sombra suave só em cartões (opacidade 8%). Botões não têm sombra, para não competir com o contraste.

**Foco:** anel de 3 pt em Azul Primário, com 2 pt de espaço até o controle. Vale para teclado e para lupa.

**Movimento:** nenhuma animação automática. Quando o aparelho pede para reduzir movimento, transições são desligadas.

**Estados de componente:**

| Estado | Botão primário | Botão de contorno | Campo |
|---|---|---|---|
| Padrão | fundo `primario`, texto branco | borda e texto `primario` | borda `borda`, texto `texto` |
| Pressionado | opacidade 80% | opacidade 80% | borda `primario` |
| Desativado | opacidade 55%, com motivo anunciado | opacidade 55%, com motivo anunciado | borda `borda`, rótulo visível |
| Erro | (não se aplica) | (não se aplica) | borda `erro`, texto "Erro:" e mensagem junto ao campo |

Regra de desativado: o controle desativado sempre diz por que está assim (por exemplo, "Nenhum exemplar disponível no momento"). Cor sozinha não basta.

## 1. Regras transversais

- **Ordem de leitura:** título da tela primeiro (recebe o foco ao abrir), depois conteúdo, depois ações. Voltar à esquerda do título e Ajuda à direita.
- **Papéis:** título é `header`; botão é `button`; link é `link`; caixa de seleção é `checkbox`; opção única é `radio`; lista de seleção é `combobox`; controle ajustável é `adjustable`.
- **Área de toque:** mínimo 48 × 48 pt.
- **Erros:** aparecem junto ao campo, são lidos com o campo ("E-mail. Erro: Digite um e-mail válido, por exemplo nome@email.com") e são anunciados ao enviar.
- **Status e sucesso:** anunciados e visíveis na tela.
- **Movimento:** nenhuma animação automática sem pausa. Confete é só visual e não é lido.
- **Texto:** frases curtas, sem "acima", "abaixo", "ao lado" ou "à direita". Isso é verificado por teste.
- **Colar senha:** permitido em todos os campos de senha (WCAG 3.3.8).
- **Idioma:** pt-BR em toda a aplicação.
- **Acesso protegido:** Home, Minha Biblioteca, Clube Literário e Perfil exigem conta entrada. Sem conta, o app vai direto para o Login, sem mostrar tela vazia.

## 2. Login

### 2.1 Tela de Login
Ordem de leitura:
1. Título "Biblioteca Online" (cabeçalho), com o botão **Ajuda** no canto superior direito.
2. Campo **E-mail**. Erro: "Digite um e-mail válido, por exemplo nome@email.com".
3. Campo **Senha** com botão **Mostrar senha** / **Ocultar senha** dentro do campo.
4. Botão **Entrar**. Carregando: "Entrar, ocupado".
5. Link **Esqueci minha senha**. Sem e-mail válido, o erro pede o e-mail no campo E-mail. Com e-mail válido, mostra: "Se [e-mail] estiver cadastrado, você vai receber um e-mail com as instruções para criar uma nova senha."
6. Botão **Criar conta**.

Critérios de aceite:
- Enviar com campos vazios mostra erro em cada campo e anuncia os dois erros juntos.
- Dados errados abrem a tela de erro de credenciais.
- A conta de teste (`teste@biblioteca.com`) funciona. O e-mail `indisponivel@teste.com` simula serviço fora do ar.

### 2.2 Erro: credenciais inválidas
- "E-mail ou senha incorretos." e "Confira os dados e tente de novo." Anunciado ao abrir.
- **Tentar novamente** volta ao login com o e-mail digitado.

### 2.3 Erro: serviço indisponível
- "O sistema está temporariamente indisponível. Tente novamente mais tarde."
- **Tentar novamente** volta à tela anterior e repete a ação.

## 3. Cadastro (7 etapas)

Cada tela tem o indicador "Etapa X de 7", anunciado por texto, não só por barra visual.

1. **Dados pessoais:** Nome completo, E-mail, Senha (com "Mínimo de 6 caracteres" visível), botão **Próximo**. E-mail já cadastrado: "Este e-mail já tem cadastro. Volte e use Entrar."
2. **Endereço:** CEP (com 8 números preenche Rua, Estado e Cidade e anuncia "Endereço encontrado"), Rua, Número e Complemento lado a lado, **Estado** (seletor), **Cidade** (seletor, depois do Estado), botão **Próximo**.
3. **Gêneros preferidos:** uma caixa de seleção por gênero, em uma coluna, na ordem do desenho. Categorias especiais **LGBTQIA+** e **Acessibilidade**. Erro se nada for marcado.
4. **Como receber os livros:** **Quero receber livros físicos** e **Prefiro apenas livros digitais** (se excluem). **Melhor dia para recebimento** (some quando "apenas digitais" está marcado). **Tempo de empréstimo** (controle ajustável com 6 posições). Botão **Próximo**.
5. **Regras de empréstimo:** texto "Os livros emprestados devem ser bem cuidados e devolvidos no estado em que foram recebidos. Caso contrário, poderá haver restrições futuras." Botão **Próximo** abre os Termos.
6. **Termos e Políticas:** texto rolável com **Diminuir fonte** e **Aumentar fonte** (o nome anuncia o tamanho). Caixa **Li e aceito os Termos e Políticas**. Botão **Aceitar e continuar**. Sem marcar a caixa, mostra "Marque a caixa para continuar.".
7. **Confirmação:** resumo em blocos (Nome, E-mail, Endereço, Gêneros, Recebimento). Cada bloco tem botão **Editar Nome**, **Editar E-mail** etc. Botão **Confirmar cadastro** (verde).
8. **Sucesso:** "Cadastro concluído com sucesso!" e "Bem-vindo(a) à nossa Biblioteca Online.", botão **Ir para Home**. Sem botão Voltar. A mensagem é anunciada ao abrir.

Ajustes do desenho: os gêneros estão em uma coluna no aplicativo, para a leitura linear.

## 4. Home

Ordem de leitura:
1. Título "Home".
2. Campo **Pesquisar** (placeholder "Buscar livros, autores ou categorias"). Ao parar de digitar, anuncia "N resultados".
3. Carrossel **Novidades**: anuncia "Novidades, N livros".
4. Carrossel **Mais emprestados**.
5. Carrossel **Recomendados para você** (aparece se houver gêneros escolhidos).
6. **Destaques do Clube Literário**: lista vertical. Cada clube é um botão com nome, próximo encontro e livro do mês.

Cada cartão de livro tem a capa (com texto alternativo), o cartão clicável com título e autor, e as ações **Emprestar {título}** e **Adicionar à lista: {título}** (ou **Remover da lista: {título}**). Ao mudar a lista, anuncia "{título} adicionado à lista".

## 5. Detalhes do livro

Ordem de leitura: capa (imagem com texto alternativo); título; autor; nota ("Nota 4,6 de 5, 128 avaliações"); etiquetas de formato (Físico, Digital, Audiobook, Braile); **Sinopse** (bloco de texto); gêneros; botão **Emprestar** (ou aviso de que o livro já está emprestado); **Adicionar à lista**; seção **Resenhas** com cada resenha lida como autor, nota e texto; **Escrever resenha** (nota com controle ajustável e campo de texto).

Não há botão de leitura em voz alta. A sinopse é texto e o TalkBack a lê.

## 6. Empréstimo

Ordem: cartão do livro (capa com texto alternativo, título, autor); **Formato** (seletor, só quando há mais de um formato); **Disponibilidade** ("N exemplares disponíveis" ou "Nenhum exemplar disponível no momento"); **Entrega**; **Prazo de devolução** (data e tempo escolhido); botão **Confirmar empréstimo** (desativado se não houver exemplar, com o motivo anunciado).

Após confirmar, na mesma tela: "Empréstimo confirmado!" (anunciado), aviso com o livro, formato, entrega e data de devolução, e botões **Ver Minha Biblioteca** e **Voltar para Home**.

## 7. Minha Biblioteca (aba)

- **Empréstimos ativos:** cada item tem capa com texto alternativo, título, autor, formato e "Devolver até {data}", e os botões **Detalhes de {título}** e **Devolver {título}**. Devolver pede confirmação.
- **Minha lista:** livros salvos, cada um com **Emprestar** e **Remover da lista**.
- Vazio: "Você não tem empréstimos ativos." com **Procurar livros**; "Sua lista está vazia." com a instrução do botão.

## 8. Clube literário

- **Clubes disponíveis:** cada cartão tem imagem decorativa, nome, descrição e botão **Participar do {clube}** ou **Abrir {clube}** (para quem já participa). Participar anuncia "Você entrou no {clube}".
- **Clube selecionado:** título com o nome do clube; descrição; **Livro do mês** (botão para o livro); **Agenda de encontros e leituras** (cada item lido como data e texto); **Chat ao vivo** (mensagens lidas como "Autor: texto"; novas mensagens de outras pessoas são anunciadas); campo **Mensagem** com erro "Escreva uma mensagem antes de enviar."; botão **Enviar mensagem**; botão **Sair do clube** (vermelho, com confirmação).

## 9. Perfil

Ordem: foto (imagem com "Foto do perfil", ou iniciais decorativas); **Alterar foto**; nome; e-mail; **Recebimento de livros** (caixas **Quero receber livros físicos**, **Prefiro apenas livros digitais** e **Preciso receber livros em Braille**); **Meus empréstimos** (lista com situação); **Minhas resenhas**; botão **Editar perfil**; **Mais opções** (**Termos e Políticas**, **Suporte para Pessoas com Deficiência**, **Ajuda**); botão **Sair** (vermelho, com confirmação).

## 10. Suporte para pessoas com deficiência

1. **Leitura contínua pelo TalkBack:** texto de orientação. Explica que a leitura contínua fica nas configurações do TalkBack e que o nome da opção pode variar conforme a versão. Não há interruptor nem voz do aplicativo.
2. **Contato com suporte especializado:** botões **WhatsApp do suporte de acessibilidade** e **Ligar para o suporte de acessibilidade, {número}**.
3. **Recursos de acessibilidade:** botão **Ver explicação** (expandido ou recolhido), com os gestos do TalkBack e atalhos do aplicativo.
4. **Pedir suporte:** seletor **Tipo de atendimento**, campo **Mensagem** (mínimo de 5 caracteres, com erro), botão **Solicitar suporte**. Após enviar, anuncia o protocolo.

Sem conta: o erro pede para entrar na conta ou usar WhatsApp ou telefone.

## 11. Ajuda (em todas as telas)

Canais em cartões, cada um com ícone desenhado e botão: **Telefone** (**Ligar**), **Chat ao vivo** (**Abrir chat**, pede login), **WhatsApp** (**Abrir WhatsApp**), **E-mail** (**Enviar e-mail**). Os números aparecem em texto. Botão para **Suporte para Pessoas com Deficiência**.

## 12. Critérios de aceite gerais

- Todo fluxo funciona só com teclado ou leitor de tela, sem gesto obrigatório de arrastar.
- Nenhuma informação depende só de cor (erros e status têm texto).
- Contraste mínimo: texto 4,5:1; controles e bordas 3:1.
- Reflow até 400% de zoom sem rolagem horizontal.
- Capas com texto alternativo; sinopses em texto, nunca em imagem.
- Testes automatizados (unidade, integração e acessibilidade) rodam com `npm test`. Testes de navegador (Playwright) rodam com `npm run test:e2e`. Os `testID` estão em `app/IDS-DE-TESTE.md`.
- Verificação manual com TalkBack (Android) e VoiceOver (iOS) em cada fluxo desta spec. Ainda pendente neste protótipo.

## 13. Histórico desta revisão (2026-12)

- **Sistema visual:** tokens de cor, espaço, raio, tipografia, sombra, foco e estados (seção 0.1). Contrastes recalculados e conferidos.
- **Rótulos em frase:** "Adicionar à lista", "Remover da lista", "Solicitar suporte" e "Confirmar empréstimo" (pt-BR, uma palavra de maiúscula no início).
- **Proteção das abas:** acesso direto a uma aba sem conta leva ao Login (antes, Perfil ficava em branco).
- **Logotipo do Login:** é uma imagem com nome ("Logotipo Biblioteca Online"). O título da tela continua sendo o único cabeçalho.
- **Anúncios:** o temporizador de anúncio do TalkBack não tenta mais carregar o módulo depois do fim da tela ou do teste.
- **Testes:** `npm test` roda unidade, integração e acessibilidade (81 testes). Os scripts `test:unidade`, `test:integracao` e `test:acessibilidade` usam a flag `--testPathPatterns` do Jest 30.
- **Cobertura adicionada:** cadastro (7 etapas, validação, CEP, recebimento, Termos e confirmação), clube (lista, participar, chat, sair), tela de serviço indisponível e proteção das abas. Testes de navegador (Playwright): cadastro completo, clube com chat, serviço indisponível e validação da etapa 1.
- **Pendências:** verificação manual com TalkBack e VoiceOver em aparelho real, ainda não feita.

