// Editar perfil: nome e e-mail
import { useRouter } from 'expo-router';
import { useState } from 'react';

import Botao from '../components/Botao';
import Campo from '../components/Campo';
import { Cartao, Tela } from '../components/Layout';
import { useApp } from '../estado/AppContext';
import { anunciar } from '../util/acessibilidade';
import { emailValido } from '../util/formatos';

export default function EditarPerfil() {
  const router = useRouter();
  const { usuario, atualizarUsuario, emailEmUso } = useApp();
  const [nome, setNome] = useState(usuario?.nome || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [erros, setErros] = useState({});

  function salvar() {
    const e = {};
    if (nome.trim().split(/\s+/).length < 2) e.nome = 'Digite seu nome completo, com nome e sobrenome.';
    if (!emailValido(email)) e.email = 'Digite um e-mail válido, por exemplo nome@email.com.';
    else if (emailEmUso(email, usuario.id)) e.email = 'Este e-mail já é usado por outra conta.';
    setErros(e);
    if (Object.keys(e).length) {
      anunciar(Object.values(e).join(' '));
      return;
    }
    atualizarUsuario({ nome: nome.trim(), email: email.trim() });
    anunciar('Perfil atualizado');
    router.back();
  }

  return (
    <Tela testID="tela_editar_perfil">
      <Cartao>
        <Campo rotulo="Nome completo" valor={nome} aoMudar={setNome} erro={erros.nome} autoCapitalize="words" testID="editar_nome" />
        <Campo rotulo="E-mail" valor={email} aoMudar={setEmail} erro={erros.email} keyboardType="email-address" autoCapitalize="none" testID="editar_email" />
      </Cartao>
      <Botao titulo="Salvar" onPress={salvar} testID="editar_salvar" />
      <Botao titulo="Cancelar" variante="contorno" onPress={() => router.back()} testID="editar_cancelar" />
    </Tela>
  );
}
