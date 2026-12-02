// Tela de Sucesso – Cadastro Finalizado
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { BackHandler, StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import Icone from '../../components/Icone';
import { Etapas } from '../../components/Layout';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';

// Posições fixas dos pedaços de confete (decorativos).
const CONFETES = [
  [8, 10, '#1565C0', 20], [22, 70, '#D32F2F', -30], [35, 18, '#E68A00', 45], [50, 82, '#1B5E20', 10],
  [62, 8, '#1976D2', -15], [75, 60, '#D32F2F', 60], [88, 22, '#1B5E20', -45], [15, 45, '#E68A00', 30],
  [83, 85, '#1565C0', 15], [45, 2, '#1B5E20', -60], [92, 50, '#E68A00', 25], [5, 80, '#1976D2', -20],
];

export default function CadastroSucesso() {
  const router = useRouter();
  const { limparRascunho } = useApp();

  useEffect(() => {
    anunciar('Cadastro concluído com sucesso! Bem-vindo, bem-vinda à nossa Biblioteca Online.');
    // O botão Voltar do Android não volta para o cadastro.
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, []);

  function irParaHome() {
    limparRascunho();
    router.dismissAll();
    router.replace('/home');
  }

  return (
    <View style={styles.tela} testID="tela_cadastro_sucesso">
      <Etapas atual={7} />
      <View style={styles.centro}>
        <View style={styles.confete} accessible={false} importantForAccessibility="no-hide-descendants">
          {CONFETES.map(([x, y, cor, giro], i) => (
            <View
              key={i}
              style={[styles.pedaco, { left: `${x}%`, top: `${y}%`, backgroundColor: cor, transform: [{ rotate: `${giro}deg` }] }]}
            />
          ))}
          <View style={styles.circulo}>
            <Icone nome="celebration" tamanho={52} cor={cores.verdeAcao} />
          </View>
        </View>
        <Text style={styles.titulo} accessibilityRole="header">Cadastro concluído com sucesso!</Text>
        <Text style={styles.texto}>Bem-vindo(a) à nossa Biblioteca Online.</Text>
      </View>
      <Botao titulo="Ir para Home" onPress={irParaHome} testID="cadastro_ir_home" />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundoClaro, padding: 16, gap: 16 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  confete: { width: 240, height: 180, alignItems: 'center', justifyContent: 'center' },
  pedaco: { position: 'absolute', width: 10, height: 18, borderRadius: 3 },
  circulo: { width: 104, height: 104, borderRadius: 52, backgroundColor: cores.verdeClaro, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontSize: 23, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'center' },
  texto: { fontSize: 18, color: cores.textoPrincipal, textAlign: 'center' },
});
