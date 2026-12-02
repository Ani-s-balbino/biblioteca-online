// Tela de Ajuda: canais de atendimento
import { useRouter } from 'expo-router';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import Botao from '../components/Botao';
import Icone from '../components/Icone';
import { Aviso, Cartao, Paragrafo, Tela } from '../components/Layout';
import { contatos } from '../config';
import { useApp } from '../estado/AppContext';
import { cores } from '../tema';

function Canal({ icone, titulo, detalhe, botao, onPress, testID }) {
  return (
    <Cartao testID={testID}>
      <View style={styles.linha} accessible accessibilityLabel={`${titulo}: ${detalhe}`}>
        <Icone nome={icone} tamanho={30} cor={cores.azulPrimario} />
        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>{titulo}</Text>
          <Text style={styles.detalhe}>{detalhe}</Text>
        </View>
      </View>
      <Botao titulo={botao} onPress={onPress} testID={`${testID}_botao`} />
    </Cartao>
  );
}

export default function Ajuda() {
  const router = useRouter();
  const { usuario } = useApp();
  const [erro, setErro] = useState('');

  async function abrir(url, nome) {
    setErro('');
    try {
      await Linking.openURL(url);
    } catch {
      setErro(`Não foi possível abrir ${nome} neste aparelho.`);
    }
  }

  return (
    <Tela testID="tela_ajuda">
      <Paragrafo secundario>Escolha um canal de atendimento:</Paragrafo>
      <Aviso tipo="erro" texto={erro} />
      <Canal icone="phone" titulo="Telefone" detalhe={contatos.telefoneExibicao} botao="Ligar"
        onPress={() => abrir(`tel:${contatos.telefone}`, 'o discador')} testID="ajuda_telefone" />
      <Canal icone="chat" titulo="Chat ao vivo" detalhe={contatos.horarioChat} botao="Abrir chat"
        onPress={() => (usuario ? router.push('/chat-suporte') : setErro('Entre na sua conta para usar o chat. Os outros canais funcionam sem login.'))}
        testID="ajuda_chat" />
      <Canal icone="whatsapp" titulo="WhatsApp" detalhe={contatos.whatsappExibicao} botao="Abrir WhatsApp"
        onPress={() => abrir(`https://wa.me/${contatos.whatsapp}`, 'o WhatsApp')} testID="ajuda_whatsapp" />
      <Canal icone="mail" titulo="E-mail" detalhe={contatos.email} botao="Enviar e-mail"
        onPress={() => abrir(`mailto:${contatos.email}?subject=${encodeURIComponent('Ajuda - Biblioteca Online')}`, 'o e-mail')} testID="ajuda_email" />
      <Botao titulo="Suporte para Pessoas com Deficiência" variante="contorno" icone="accessibility"
        onPress={() => router.push('/suporte')} testID="ajuda_suporte_pcd" />
    </Tela>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.textoPrincipal },
  detalhe: { fontSize: 16, color: cores.textoSecundario },
});
