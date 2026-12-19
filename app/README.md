# Biblioteca Online: aplicativo Android

Aplicativo demonstrativo feito em React Native com Expo a partir do protótipo descrito no trabalho de conclusão de curso. Reúne login, cadastro em sete etapas, telas de erro, Home, detalhes do livro, empréstimo, Minha Biblioteca, Clube Literário, perfil, termos, suporte para pessoas com deficiência e ajuda.

O aplicativo ainda não tem servidor. Contas, empréstimos, resenhas e mensagens ficam no próprio celular; as respostas dos chats são simuladas. As consultas de CEP e de cidades utilizam ViaCEP e IBGE quando há conexão.

Este documento é organizado por títulos para facilitar a navegação com leitores de tela. No NVDA, pressione `H` para percorrer os títulos.

## O que você precisa ter instalado

1. **Node.js:** versão LTS 20 ou mais nova. Para conferir, execute `node -v`.
2. **Android Studio:** fornece o Android SDK e o `adb`, usado para conversar com o celular pelo cabo USB.
3. **Celular Android:** Depuração USB ativada em Opções do desenvolvedor, se for executar pelo cabo.
4. **Expo Go:** aplicativo da Play Store, necessário apenas para o primeiro caminho de execução.

## Primeiro passo: instalar as dependências

Faça isso uma vez e repita quando o `package.json` mudar.

1. Abra a pasta `app` no VS Code.
2. Abra o terminal integrado.
3. Execute:

```bash
npm install
```

O comando instala as dependências na pasta `node_modules`.

## Caminho 1: abrir no Expo Go pelo cabo USB

1. Conecte o celular ao computador e aceite a solicitação de depuração USB.
2. No terminal, execute:

```bash
npm run android
```

3. O Expo prepara o projeto e abre o Expo Go no celular. A primeira abertura pode demorar mais.
4. Para encerrar, volte ao terminal e pressione `Ctrl+C`.

Se o `adb` não for encontrado, confira se `ANDROID_HOME` aponta para a pasta do Android SDK, normalmente `C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk`.

Sem cabo, execute `npx expo start`, localize no terminal o endereço `exp://` e informe-o no Expo Go usando **Enter URL manually**. Computador e celular precisam estar na mesma rede Wi-Fi.

## Caminho 2: gerar e instalar o aplicativo no celular

Este caminho gera o aplicativo com ícone próprio, sem depender do Expo Go.

1. Conecte o celular pelo cabo USB e confirme a depuração USB.
2. Execute:

```bash
npm run instalar-no-celular
```

O comando gera a pasta `android`, compila e instala no aparelho. Não edite manualmente a pasta `android`: ela é gerada pelo Expo.

## Executar no navegador

Para uma conferência rápida no computador, execute:

```bash
npm run web
```

O aplicativo abre no navegador e pode ser explorado com NVDA. A experiência web não substitui a validação no Android com TalkBack.

## Dados de demonstração

- Conta pronta: e-mail `teste@biblioteca.com`, senha `123456`.
- Para a tela de serviço indisponível: use `indisponivel@teste.com` e qualquer senha.
- Para erro de credenciais: use uma senha incorreta.
- Um CEP válido pode preencher rua, estado e cidade por meio dos serviços ViaCEP e IBGE. Sem internet, a cidade passa a ser um campo de texto.

Os dados ficam no dispositivo. Para começar novamente, apague os dados do aplicativo nas configurações do Android. Ao usar Expo Go, limpe os dados do Expo Go.

## Acessibilidade

- As telas têm títulos semânticos e o foco do TalkBack é direcionado ao título quando a tela abre.
- Botões de ícone possuem nomes acessíveis, como **Voltar**, **Ajuda**, **Mostrar senha**, **Editar** seguido do nome do campo, na tela de confirmação do cadastro e **Enviar mensagem**.
- Erros e mensagens de sucesso são apresentados e anunciados.
- Tempo de empréstimo e nota da resenha são controles ajustáveis pelo TalkBack e também oferecem botões **Diminuir** e **Aumentar**.
- Listas de seleção abrem uma janela com opções de rádio; a lista de cidades também oferece filtro.
- Os alvos de toque e a paleta seguem os requisitos definidos na especificação do projeto.

Essas são características implementadas e documentadas no código. A autora executou o aplicativo em um aparelho Android com TalkBack e ele está funcionando, mas falta registrar o modelo, as versões do Android e do TalkBack e o resultado por tela.

## Testes automatizados

Execute os comandos na pasta `app`.

```bash
npm test
```

Executa a suíte Jest. Para separar por área:

```bash
npm run test:acessibilidade
npm run test:unidade
npm run test:integracao
```

Para verificar estilo e regras estáticas:

```bash
npm run lint
```

## Testes de navegador com Playwright

Para executar os fluxos de ponta a ponta no navegador:

```bash
npm run test:e2e
```

O comando gera a versão web, inicia o servidor local e abre o Chrome instalado no computador. Os testes de navegador cobrem fluxos como cadastro, participação em clube e estados de erro. Eles não substituem testes de TalkBack em Android.

## Identificadores para automação Android

Os elementos importantes têm `testID`. A lista tela por tela está em [`IDS-DE-TESTE.md`](IDS-DE-TESTE.md).

- No Android, o `testID` aparece como `resource-id` no Appium Inspector e no uiautodev. Confira o formato no inspetor do dispositivo.
- O nome anunciado pelo TalkBack aparece como `content-desc` e pode ser usado pela estratégia **accessibility id** do Appium.

## Onde fica cada coisa

- `src/app/`: telas e rotas.
- `src/app/cadastro/`: etapas do cadastro.
- `src/app/(tabs)/`: quatro abas do menu inferior.
- `src/components/`: componentes reutilizados, como Botão, Campo, Caixa de seleção, Lista de seleção e Cabeçalho.
- `src/estado/AppContext.js`: estado local e regras de login, empréstimo e devolução.
- `src/dados/`: livros, clubes, termos e opções das listas.
- `src/tema.js`: tokens de cores, espaços e estilos.
- `src/config.js`: telefones, WhatsApp e e-mail demonstrativos de suporte. Substitua-os por contatos reais antes de qualquer demonstração externa que apresente o suporte como canal ativo.

## Decisões tomadas a partir do protótipo

O documento `Biblioteca Online - Desenhos de Tela (revisao 2026-12).pdf`, na pasta `docs` do repositório, apresenta as 21 telas e registra decisões de produto e acessibilidade. A [especificação refinada](../Especificacao-refinada.md) é a referência textual dos fluxos, da ordem de leitura e dos critérios de aceite.
