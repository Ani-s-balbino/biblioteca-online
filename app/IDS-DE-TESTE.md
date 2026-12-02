# IDs de teste (testID) do aplicativo

Cada elemento importante tem um `testID`. No Android ele aparece como **resource-id** no Appium Inspector e no uiautodev. O texto lido pelo TalkBack (accessibilityLabel) aparece como **content-desc** e também serve para localizar elementos (estratégia "accessibility id" do Appium).

Onde aparece `<id-do-livro>` ou `<id-do-clube>`, troque pelo identificador, por exemplo `dom-casmurro` ou `classicos`. Os identificadores estão em `src/dados/livros.js` e `src/dados/clubes.js`.

## Em todas as telas

- `cabecalho_voltar`: botão Voltar
- `cabecalho_titulo`: título da tela
- `cabecalho_ajuda`: botão Ajuda

## Login

- `tela_login`
- `login_email`
- `login_senha`
- `login_entrar`
- `login_esqueci_senha`
- `login_aviso`
- `login_criar_conta`

## Erro – Credenciais Inválidas

- `tela_erro_credenciais`
- `erro_credenciais_mensagem`
- `erro_credenciais_tentar`

## Erro – Serviço Indisponível

- `tela_erro_servico`
- `erro_servico_mensagem`
- `erro_servico_tentar`

## Cadastro 1 – Dados Pessoais

- `tela_cadastro_dados`
- `cadastro_nome`
- `cadastro_email`
- `cadastro_senha`
- `cadastro_dados_proximo`

## Cadastro 2 – Endereço

- `tela_cadastro_endereco`
- `cadastro_cep`
- `cadastro_cep_aviso`
- `cadastro_rua`
- `cadastro_numero`
- `cadastro_complemento`
- `cadastro_estado`
- `cadastro_cidade`
- `cadastro_endereco_proximo`

## Cadastro 3 – Gêneros

- `tela_cadastro_generos`
- `cadastro_genero_<gênero>`: por exemplo `cadastro_genero_romance`, `cadastro_genero_ficcao_cientifica` (sem acento, espaço vira _)
- `cadastro_especial_lgbtqia_` e `cadastro_especial_acessibilidade`
- `cadastro_generos_erro`
- `cadastro_generos_proximo`

## Cadastro 4 – Recebimento

- `tela_cadastro_recebimento`
- `cadastro_fisicos`
- `cadastro_apenas_digitais`
- `cadastro_dia`
- `cadastro_tempo`
- `cadastro_recebimento_erro`
- `cadastro_recebimento_proximo`

## Cadastro 5 – Regras

- `tela_cadastro_regras`
- `cadastro_regras_texto`
- `cadastro_regras_proximo`

## Termos e Políticas

- `tela_termos`
- `termos_diminuir_fonte`
- `termos_aumentar_fonte`
- `termos_texto`
- `termos_aceito`
- `termos_erro`
- `termos_aceitar`
- `termos_voltar`

## Cadastro 6 – Confirmação

- `tela_cadastro_confirmacao`
- `confirmacao_<campo>_valor` e `confirmacao_<campo>_editar`, onde `<campo>` é `nome`, `email`, `endereco`, `generos` ou `recebimento`
- `cadastro_confirmar`

## Cadastro 7 – Sucesso

- `tela_cadastro_sucesso`
- `cadastro_ir_home`

## Menu inferior (abas)

- `aba_home`
- `aba_biblioteca`
- `aba_clube`
- `aba_perfil`

## Home

- `novidades_carrossel`, `populares_carrossel`, `recomendados_carrossel`
- `tela_home`
- `home_busca`
- `destaque_clube_<id-do-clube>`
- `<prefixo>_<id-do-livro>_abrir / _emprestar / _lista (cartões de livro)`

## Detalhes do Livro

- `tela_detalhes_livro`
- `detalhes_titulo`
- `detalhes_sinopse`
- `detalhes_emprestar`
- `detalhes_lista`
- `detalhes_resenha_aviso`
- `resenha_nota`
- `resenha_texto`
- `resenha_publicar`
- `resenha_cancelar`
- `detalhes_escrever_resenha`

## Empréstimo

- `tela_emprestimo_sucesso`
- `emprestimo_mensagem_sucesso`
- `emprestimo_ver_biblioteca`
- `emprestimo_voltar_home`
- `tela_emprestimo`
- `emprestimo_formato`
- `emprestimo_disponibilidade`
- `emprestimo_entrega`
- `emprestimo_prazo`
- `emprestimo_confirmar`

## Minha Biblioteca

- `tela_biblioteca`
- `biblioteca_procurar`
- `biblioteca_emprestimo_<id-do-livro>`
- `biblioteca_detalhes_<id-do-livro>`
- `biblioteca_devolver_<id-do-livro>`
- `<prefixo>_<id-do-livro>_abrir / _emprestar / _lista (cartões de livro)`

## Clube Literário – lista

- `tela_clubes`
- `clube_<id-do-clube>`
- `clube_<id-do-clube>_abrir`
- `clube_<id-do-clube>_participar`

## Clube Literário – clube selecionado

- `tela_clube_selecionado`
- `clube_livro_do_mes`
- `clube_sair`
- `clube_participar`
- `clube_chat_campo`, `clube_chat_enviar`, `clube_chat_mensagens`

## Perfil

- `tela_perfil`
- `perfil_nome`
- `perfil_email`
- `perfil_alterar_foto`
- `perfil_fisicos`
- `perfil_apenas_digitais`
- `perfil_braile`
- `perfil_emprestimos`
- `perfil_resenhas`
- `perfil_editar`
- `perfil_termos`
- `perfil_suporte`
- `perfil_ajuda`
- `perfil_sair`

## Editar Perfil

- `tela_editar_perfil`
- `editar_nome`
- `editar_email`
- `editar_salvar`
- `editar_cancelar`

## Suporte para Pessoas com Deficiência

- `tela_suporte`
- `suporte_whatsapp`
- `suporte_telefone`
- `suporte_ver_explicacao`
- `suporte_explicacao`
- `suporte_tipo`
- `suporte_mensagem`
- `suporte_protocolo`
- `suporte_solicitar`

## Ajuda

- `tela_ajuda`
- `ajuda_telefone`, `ajuda_chat`, `ajuda_whatsapp`, `ajuda_email`: cartão de cada canal
- `ajuda_telefone_botao`, `ajuda_chat_botao`, `ajuda_whatsapp_botao`, `ajuda_email_botao`: botões Ligar, Abrir chat, Abrir WhatsApp e Enviar e-mail
- `ajuda_suporte_pcd`

## Chat ao vivo (suporte)

- `tela_chat_suporte`
- `suporte_chat_campo`, `suporte_chat_enviar`, `suporte_chat_mensagens`

## Capas

- `capa_<id-do-livro>`: capa do livro (imagem com texto alternativo: título, autor e gêneros)

## Componentes que geram IDs extras

- Campo de senha: `<id>_mostrar` (botão Mostrar/Ocultar senha).
- Qualquer campo com erro: `<id>_erro` (mensagem de erro).
- Lista de seleção: `<id>_opcao_<valor>` para cada opção, `<id>_fechar` e `<id>_filtro` (quando há mais de 12 opções).
- Controle ajustável: `<id>_diminuir` e `<id>_aumentar`.
- Prefixos dos cartões de livro na Home: `novidades`, `populares`, `recomendados`, `busca`; em Minha Biblioteca: `minha_lista`.
- Prefixos de chat: `clube_chat` e `suporte_chat`.
