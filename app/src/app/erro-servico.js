// Tela de Erro – Serviço Indisponível
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../components/Botao';
import Icone from '../components/Icone';
import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';

const MENSAGEM = 'O sistema está temporariamente indisponível. Tente novamente mais tarde.';

export default function ErroServico() {
  const router = useRouter();
  useEffect(() => {
    anunciar(MENSAGEM);
  }, []);

  return (
    <View style={styles.tela} testID="tela_erro_servico">
      <View style={styles.circulo}>
        <Icone nome="warning" tamanho={52} cor={cores.branco} />
      </View>
      <Text style={styles.mensagem} testID="erro_servico_mensagem">{MENSAGEM}</Text>
      <Botao titulo="Tentar Novamente" onPress={() => router.back()} testID="erro_servico_tentar" style={styles.botao} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundoClaro, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 20 },
  circulo: { width: 104, height: 104, borderRadius: 52, backgroundColor: cores.vermelhoErro, alignItems: 'center', justifyContent: 'center' },
  mensagem: { color: cores.textoPrincipal, fontSize: 19, lineHeight: 27, textAlign: 'center' },
  botao: { alignSelf: 'stretch' },
});
