import { Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, TOQUE_MINIMO } from '../tema';
import Icone from './Icone';

// Caixa de seleção (checkbox). O TalkBack lê: "Rótulo, caixa de seleção, marcada/não marcada".
export default function CaixaSelecao({ rotulo, descricao, marcado, aoAlternar, testID, tipo = 'checkbox' }) {
  const ehRadio = tipo === 'radio';
  const icone = ehRadio
    ? marcado ? 'radio-button-checked' : 'radio-button-unchecked'
    : marcado ? 'check-box' : 'check-box-outline-blank';
  return (
    <Pressable
      onPress={aoAlternar}
      testID={testID}
      accessibilityRole={tipo}
      accessibilityLabel={descricao ? `${rotulo}. ${descricao}` : rotulo}
      aria-checked={!!marcado}
      style={styles.linha}
    >
      <Icone nome={icone} tamanho={28} cor={marcado ? cores.azulPrimario : cores.textoSecundario} />
      <View style={styles.textos}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        {!!descricao && <Text style={styles.descricao}>{descricao}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: TOQUE_MINIMO, paddingVertical: 4 },
  textos: { flex: 1 },
  rotulo: { fontSize: 17, color: cores.textoPrincipal },
  descricao: { fontSize: 15, color: cores.textoSecundario, marginTop: 2 },
});
