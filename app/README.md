# Biblioteca Online – aplicativo Android

Aplicativo feito em React Native com Expo a partir do protótipo descrito no TCC. Tem todas as telas do protótipo: login, cadastro em 7 etapas, telas de erro, Home, Detalhes do Livro, Empréstimo, Minha Biblioteca, Clube Literário, Perfil, Termos e Políticas, Suporte para Pessoas com Deficiência e Ajuda.

O aplicativo ainda não tem servidor. Os dados (contas, empréstimos, resenhas, mensagens) ficam salvos no próprio celular, e as respostas dos chats são simuladas.

Dica para o NVDA: este arquivo é organizado por títulos. Use a tecla H para pular de uma seção para a outra.

## O que você precisa ter instalado

1. **Node.js**, versão LTS (20 ou mais nova). Para conferir, abra o terminal e digite `node -v`.
2. **Android Studio**, que você já tem. Ele traz o `adb`, o programa que conversa com o celular pelo cabo USB.
3. No celular Android: **Depuração USB** ligada, em Configurações, Opções do desenvolvedor.
4. No celular: o aplicativo **Expo Go**, da Play Store (só para o Caminho 1).

## Primeiro passo: instalar as dependências

Faça isso uma vez só, e de novo sempre que o arquivo `package.json` mudar.

1. Abra a pasta `app` no VS Code. No menu Arquivo, use Abrir Pasta (atalho Ctrl+K e depois Ctrl+O).
2. Abra o terminal com Ctrl+' (Ctrl e a tecla de aspas simples).
3. Digite o comando abaixo e pressione Enter:

```
npm install
```

O comando baixa as bibliotecas para a pasta `node_modules`. Pode levar alguns minutos. Quando terminar, o cursor do terminal volta a aceitar comandos.

## Caminho 1 (mais rápido): abrir no Expo Go pelo cabo USB

1. Ligue o celular no computador pelo cabo USB e aceite a pergunta "Permitir depuração USB?" no celular.
2. No terminal do VS Code, digite:

```
npm run android
```

3. O Expo prepara o aplicativo e abre o Expo Go no celular sozinho. A primeira abertura demora mais.
4. Para parar, volte ao terminal e pressione Ctrl+C.

Se aparecer um erro dizendo que o `adb` não foi encontrado, a variável `ANDROID_HOME` precisa apontar para a pasta do SDK do Android, que normalmente é `C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk`.

Sem cabo: rode `npx expo start`, procure no terminal o endereço que começa com `exp://` e digite esse endereço no Expo Go, na opção "Enter URL manually". O computador e o celular precisam estar na mesma rede Wi-Fi.

## Caminho 2: instalar o aplicativo de verdade no celular

Esse caminho gera o aplicativo "Biblioteca Online" com ícone próprio, sem precisar do Expo Go. Ele usa o Android Studio por baixo e, na primeira vez, pode levar de 10 a 20 minutos.

1. Ligue o celular pelo cabo USB, como no Caminho 1.
2. No terminal, digite:

```
npm run instalar-no-celular
```

O comando cria a pasta `android`, compila o aplicativo e instala no celular. Não edite a pasta `android` à mão: ela é gerada de novo pelo Expo.

## Ver no navegador (opcional)

Para conferir algo rápido no computador, digite `npm run web`. O aplicativo abre no navegador e também funciona com o NVDA.

## Dados de teste

- Conta pronta: e-mail `teste@biblioteca.com`, senha `123456`.
- Para ver a Tela de Erro – Serviço Indisponível, entre com o e-mail `indisponivel@teste.com` e qualquer senha.
- Para ver a Tela de Erro – Credenciais Inválidas, use uma senha errada.
- Ao digitar um CEP válido no cadastro, a rua, o estado e a cidade são preenchidos pela internet (ViaCEP e IBGE). Sem internet, a cidade vira um campo de texto.

Os dados ficam no celular. Para começar do zero, apague os dados do aplicativo nas configurações do Android (no Caminho 1, os dados do Expo Go).

## Acessibilidade

- Toda tela tem título marcado como título, e o foco do TalkBack vai para ele quando a tela abre.
- Todo botão de ícone tem nome: "Voltar", "Ajuda", "Mostrar senha", "Editar Endereço", "Enviar mensagem".
- Erros e mensagens de sucesso são anunciados automaticamente.
- O Tempo de empréstimo e a nota da resenha são controles ajustáveis: no TalkBack, deslize para cima ou para baixo com um dedo. Também há os botões Diminuir e Aumentar.
- As listas de seleção (Estado, Cidade, Dia, Formato) abrem uma janela com botões de opção. A de cidades tem um campo para filtrar.
- Botões têm pelo menos 48 pontos de altura, e as cores seguem a paleta do protótipo.

## Testes automatizados (Appium, uiautodev)

Os elementos importantes têm `testID`. A lista completa, tela por tela, está no arquivo `IDS-DE-TESTE.md`.

- No Android, o `testID` aparece como **resource-id** no Appium Inspector e no uiautodev. Confira no inspetor qual formato aparece no seu aparelho.
- O nome lido pelo TalkBack aparece como **content-desc**. Ele serve para a estratégia "accessibility id" do Appium, por exemplo `Entrar` ou `Voltar`.

## Testes de navegador (Playwright)

Para testar o aplicativo no navegador, de ponta a ponta, rode `npm run test:e2e`. O comando gera a versão web, sobe um servidor local e abre o Chrome instalado no computador. Não precisa baixar navegadores.

Os testes cobrem o cadastro completo (7 etapas, com o CEP simulado), a validação da etapa 1, a participação em um clube com envio de mensagem no chat e a tela de serviço indisponível.

Os testes de tela e de fluxo (sem navegador) rodam com `npm test`. Eles cobrem cadastro, clube, erro de serviço e Termos.

## Onde fica cada coisa

- `src/app/`: as telas. Cada arquivo é uma tela, e o nome do arquivo é o endereço dela. Por exemplo, `src/app/login.js` é a tela de login.
- `src/app/cadastro/`: as etapas do cadastro.
- `src/app/(tabs)/`: as quatro abas do menu inferior.
- `src/components/`: peças reaproveitadas, como Botão, Campo, Caixa de seleção, Lista de seleção e Cabeçalho.
- `src/estado/AppContext.js`: onde os dados são guardados e as regras (entrar, emprestar, devolver).
- `src/dados/`: livros, clubes, termos e opções das listas.
- `src/tema.js`: as cores do protótipo.
- `src/config.js`: telefones, WhatsApp e e-mail do suporte. Troque pelos contatos reais.

## Decisões tomadas a partir do protótipo

O arquivo "Biblioteca Online - Desenhos de Tela (revisao 2026-12).pdf", na pasta `docs` do repositório, traz as 21 telas atualizadas e, na última página, cada ponto do protótipo que precisou de decisão. Por exemplo: a Tela de Termos entrou no cadastro, a tela Minha Biblioteca foi criada e o Azul Secundário (#1459A8) passou no contraste também sobre o fundo claro.
