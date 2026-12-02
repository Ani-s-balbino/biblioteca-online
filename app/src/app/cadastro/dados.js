// Cadastro – Etapa 1: Dados Pessoais
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';

import Botao from '../../components/Botao';
import Campo from '../../components/Campo';
import { Cartao, Etapas, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { useApp } from '../../estado/AppContext';
import { anunciar } from '../../util/acessibilidade';
import { emailValido } from '../../util/formatos';

export default function CadastroDados() {
  const router = useRouter();
  const { editando } = useLocalSearchParams();
  const { rascunho, atualizarRascunho, emailEmUso } = useApp();
  const [nome, setNome] = useState(rascunho.nome);
  const [email, setEmail] = useState(rascunho.email);
  const [senha, setSenha] = useState(rascunho.senha);
  const [erros, setErros] = useState({});
  const emailRef = useRef(null);
  const senhaRef = useRef(null);

  function proximo() {
    const e = {};
    if (nome.trim().split(/\s+/).length < 2) e.nome = 'Digite seu nome completo, com nome e sobrenome.';
    if (!emailValido(email)) e.email = 'Digite um e-mail válido, por exemplo nome@email.com.';
    else if (emailEmUso(email)) e.email = 'Este e-mail já tem cadastro. Volte e use Entrar.';
    if (senha.length < 6) e.senha = 'A senha precisa ter pelo menos 6 caracteres.';
    setErros(e);
    if (Object.keys(e).length) {
      anunciar(`Corrija ${Object.keys(e).length === 1 ? 'o campo' : 'os campos'}: ${Object.values(e).join(' ')}`);
      return;
    }
    atualizarRascunho({ nome: nome.trim(), email: email.trim(), senha });
    if (editando) router.back();
    else router.push('/cadastro/endereco');
  }

  return (
    <Tela testID="tela_cadastro_dados">
      <Etapas atual={1} />
      <Titulo>Dados pessoais</Titulo>
      <Cartao>
        <Campo
          rotulo="Nome completo"
          valor={nome}
          aoMudar={setNome}
          placeholder="Digite seu nome completo"
          erro={erros.nome}
          autoComplete="name"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
          testID="cadastro_nome"
        />
        <Campo
          ref={emailRef}
          rotulo="E-mail"
          valor={email}
          aoMudar={setEmail}
          placeholder="Digite seu e-mail"
          erro={erros.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          returnKeyType="next"
          onSubmitEditing={() => senhaRef.current?.focus()}
          testID="cadastro_email"
        />
        <Campo
          ref={senhaRef}
          rotulo="Senha"
          valor={senha}
          aoMudar={setSenha}
          placeholder="Digite sua senha"
          erro={erros.senha}
          senha
          autoComplete="new-password"
          dica="Mínimo de 6 caracteres"
          testID="cadastro_senha"
        />
        <Paragrafo secundario testID="cadastro_senha_ajuda">Mínimo de 6 caracteres</Paragrafo>
      </Cartao>
      <Botao titulo={editando ? 'Salvar e voltar' : 'Próximo'} onPress={proximo} testID="cadastro_dados_proximo" />
    </Tela>
  );
}
