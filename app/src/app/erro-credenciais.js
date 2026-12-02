// Tela de Erro – Credenciais Inválidas
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../components/Botao';
import Icone from '../components/Icone';
import { Paragrafo } from '../components/Layout';
import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';

export default function ErroCredenciais() {
  const router = useRouter();
  useEffect(() => {
    anunciar('E-mail ou senha incorretos.');
  }, []);

  return (
    <View style={styles.tela} testID="tela_erro_credenciais">
      <View style={styles.circulo}>
        <Icone nome="warning" tamanho={52} cor={cores.vermelhoErro} />
      </View>
      <Text style={styles.mensagem} testID="erro_credenciais_mensagem">E-mail ou senha incorretos.</Text>
      <Paragrafo secundario style={{ textAlign: 'center' }}>Confira os dados e tente de novo.</Paragrafo>
      <Botao titulo="Tentar Novamente" onPress={() => router.back()} testID="erro_credenciais_tentar" style={styles.botao} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundoClaro, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  circulo: { width: 104, height: 104, borderRadius: 52, backgroundColor: cores.vermelhoClaro, alignItems: 'center', justifyContent: 'center' },
  mensagem: { color: cores.vermelhoErro, fontWeight: '700', fontSize: 21, textAlign: 'center' },
  botao: { alignSelf: 'stretch' },
});
