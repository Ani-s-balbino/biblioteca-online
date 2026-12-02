// Tela de Login
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import Botao, { Link } from '../components/Botao';
import Campo from '../components/Campo';
import { Aviso, Cartao, Tela } from '../components/Layout';
import { useApp } from '../estado/AppContext';
import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';

import { emailValido } from '../util/formatos';

const capa = require('../../assets/capa-biblioteca.png');

export default function Login() {
  const router = useRouter();
  const { entrar, limparRascunho } = useApp();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [aviso, setAviso] = useState('');
  const [carregando, setCarregando] = useState(false);
  const senhaRef = useRef(null);

  async function aoEntrar() {
    const novos = {};
    if (!email.trim()) novos.email = 'Digite seu e-mail.';
    else if (!emailValido(email)) novos.email = 'Digite um e-mail válido, por exemplo nome@email.com.';
    if (!senha) novos.senha = 'Digite sua senha.';
    setErros(novos);
    setAviso('');
    if (Object.keys(novos).length) {
      anunciar(Object.values(novos).join(' '));
      return;
    }
    setCarregando(true);
    const resultado = await entrar(email, senha);
    setCarregando(false);
    if (resultado === 'ok') {
      setSenha('');
      router.replace('/home');
    } else if (resultado === 'invalido') {
      setSenha('');
      router.push('/erro-credenciais');
    } else {
      router.push('/erro-servico');
    }
  }

  function esqueciSenha() {
    if (!emailValido(email)) {
      setErros({ email: 'Digite seu e-mail no campo E-mail para recuperar a senha.' });
      anunciar('Digite seu e-mail no campo E-mail para recuperar a senha.');
      return;
    }
    setErros({});
    setAviso(`Se ${email.trim()} estiver cadastrado, você vai receber um e-mail com as instruções para criar uma nova senha.`);
  }

  function criarConta() {
    limparRascunho();
    router.push('/cadastro/dados');
  }

  return (
    <Tela testID="tela_login">
      <View style={styles.logo}>
        <Image
          source={capa}
          style={styles.capaLogin}
          resizeMode="cover"
          accessible
          accessibilityRole="image"
          accessibilityLabel="Logotipo Biblioteca Online, com a capa do aplicativo"
        />
        <Text style={styles.logoTexto}>Biblioteca Online</Text>
      </View>

      <Cartao>
        <Campo
          rotulo="E-mail"
          valor={email}
          aoMudar={setEmail}
          placeholder="Digite seu e-mail"
          erro={erros.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => senhaRef.current?.focus()}
          testID="login_email"
        />
        <Campo
          ref={senhaRef}
          rotulo="Senha"
          valor={senha}
          aoMudar={setSenha}
          placeholder="Digite sua senha"
          erro={erros.senha}
          senha
          autoComplete="password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={aoEntrar}
          testID="login_senha"
        />
        <Botao titulo="Entrar" onPress={aoEntrar} carregando={carregando} testID="login_entrar" />
        <Link titulo="Esqueci minha senha" onPress={esqueciSenha} testID="login_esqueci_senha" />
        <Aviso tipo="info" texto={aviso} testID="login_aviso" />
      </Cartao>

      <Botao titulo="Criar conta" variante="contorno" onPress={criarConta} testID="login_criar_conta" />
      <Link titulo="Sobre o aplicativo" onPress={() => router.push('/sobre')} testID="login_sobre" />
    </Tela>
  );
}

const styles = StyleSheet.create({
  logo: { alignItems: 'center', gap: 6, paddingTop: 8, paddingBottom: 4 },
  capaLogin: { width: '42%', maxWidth: 180, aspectRatio: 4 / 5, borderRadius: 14, backgroundColor: cores.linha },
  logoTexto: { fontSize: 26, fontWeight: '700', color: cores.primario },
});
