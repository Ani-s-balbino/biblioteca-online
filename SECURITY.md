# Segurança

Este é um aplicativo Android de biblioteca acessível, feito com React Native e Expo, projeto de conclusão de curso técnico. Ele é um protótipo funcional: **não tem servidor**. As contas, os empréstimos, as resenhas e as mensagens ficam salvos no próprio celular, e as respostas dos chats são simuladas.

## Escopo

Esta política cobre o código deste repositório, na pasta `app/`. Ela não cobre o Expo, o React Native, o Android, o Expo Go, os serviços ViaCEP e IBGE, nem o WhatsApp.

## Limitações conhecidas

Estas limitações já são conhecidas e fazem parte do estado atual do protótipo. Relate se você encontrar um agravante ou uma forma de explorá-las que não está descrita aqui.

- **Senhas em texto simples.** A senha digitada no cadastro é guardada, sem proteção, no armazenamento local do aplicativo (AsyncStorage) e comparada diretamente no login (`app/src/estado/AppContext.js`). Isso serve para estudo e teste. Não use neste aplicativo uma senha que você usa em outro serviço. Antes de qualquer uso real, seria preciso um servidor, senhas com hash e armazenamento seguro no aparelho.
- **Conta de teste pública.** O e-mail `teste@biblioteca.com` e a senha `123456` estão no código e no README de propósito, para estudo e automação de testes. Não são credenciais reais.
- **Recuperação de senha simulada.** Não há servidor para enviar e-mail. A tela apenas mostra um aviso.
- **Dependências com vulnerabilidades conhecidas.** Em 19/12/2026, depois de atualizar as dependências ao Expo SDK 58.1, o `npm audit` sobre `app/package-lock.json` aponta 0 críticas, 0 altas e 22 moderadas. As moderadas são negação de serviço em `glob` e `minimatch`, usados pelas ferramentas de teste (Jest) e de build do Expo. A correção que o npm sugere é trocar para versões anteriores e incompatíveis do Expo e do Jest, então não foi aplicada. Os pacotes afetados não aparecem nos bundles web e Android gerados em 19/12/2026, mas isso não substitui uma análise de risco completa. A situação deve ser revista quando o Expo e o Jest publicarem atualizações.

## O que reportar

- Credencial real, chave de API, certificado ou dado pessoal real publicado por engano no repositório.
- Forma de ler os dados salvos pelo aplicativo a partir de outro aplicativo ou de um backup, além do que já está descrito acima.
- Envio de dados para um destino que não seja o esperado. Hoje o aplicativo consulta apenas o ViaCEP (com o CEP digitado) e o IBGE (com a sigla do estado), por HTTPS.
- Abertura de telefone, WhatsApp, e-mail ou link sem que a pessoa toque no botão correspondente.
- Permissão maior do que a necessária. O `app.json` declara apenas o acesso às fotos, para trocar a foto do perfil. O manifesto Android final é gerado pelo Expo e não foi inspecionado.
- Dependência com vulnerabilidade que afete o aplicativo instalado.

## Como reportar

1. Use a opção **Security**, depois **Report a vulnerability**, nesta página do repositório. Ela mantém o relato privado entre você e a mantenedora.
2. Descreva o que acontece, como reproduzir, a versão ou o commit afetado e o impacto que você imagina. Não coloque credenciais, tokens nem dados pessoais de terceiros no relato.
3. Não abra uma issue pública com detalhes que permitam explorar o problema.

## O que esperar

Os relatos são analisados pela mantenedora, que mantém este projeto sozinha e sem prazo contratual. Se o relato envolver uma credencial ou token exposto, revogue-o você mesma antes de qualquer outra providência: remover o arquivo do histórico não desfaz a exposição.

## Versões com suporte

Apenas a versão mais recente, no branch principal, recebe correções.
