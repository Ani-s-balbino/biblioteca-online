import { Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, TOQUE_MINIMO } from '../tema';
import { anunciar } from '../util/acessibilidade';
import Icone from './Icone';

/**
 * Controle deslizante acessível com posições fixas.
 * No TalkBack: deslize para cima ou para baixo com um dedo para mudar o valor.
 * Também tem os botões "Diminuir" e "Aumentar".
 */
export default function Ajustavel({ rotulo, opcoes, indice, aoMudar, testID }) {
  const max = opcoes.length - 1;
  const pos = max > 0 ? (indice / max) * 100 : 0;

  function mudar(novo) {
    const i = Math.max(0, Math.min(max, novo));
    if (i !== indice) {
      aoMudar(i);
      anunciar(opcoes[i]);
    }
  }

  return (
    <View style={styles.grupo}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={rotulo}
        accessibilityValue={{ text: opcoes[indice] }}
        accessibilityHint="Deslize para cima ou para baixo para ajustar"
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          if (e.nativeEvent.actionName === 'increment') mudar(indice + 1);
          if (e.nativeEvent.actionName === 'decrement') mudar(indice - 1);
        }}
        testID={testID}
        style={styles.area}
      >
        <Text style={styles.rotulo}>{rotulo}</Text>
        <Text style={styles.valor}>{opcoes[indice]}</Text>
        <View style={styles.trilho}>
          <View style={[styles.preenchido, { width: `${pos}%` }]} />
          <View style={[styles.botaoTrilho, { left: `${pos}%` }]} />
        </View>
        <View style={styles.extremos}>
          <Text style={styles.extremo}>{opcoes[0]}</Text>
          <Text style={styles.extremo}>{opcoes[max]}</Text>
        </View>
      </View>
      <View style={styles.botoes}>
        <Pressable
          onPress={() => mudar(indice - 1)}
          accessibilityRole="button"
          accessibilityLabel={`Diminuir ${rotulo}`}
          aria-disabled={indice === 0}
          disabled={indice === 0}
          testID={testID ? `${testID}_diminuir` : undefined}
          style={[styles.botao, indice === 0 && styles.inativo]}
        >
          <Icone nome="remove" cor={cores.azulPrimario} />
          <Text style={styles.botaoTexto}>Diminuir</Text>
        </Pressable>
        <Pressable
          onPress={() => mudar(indice + 1)}
          accessibilityRole="button"
          accessibilityLabel={`Aumentar ${rotulo}`}
          aria-disabled={indice === max}
          disabled={indice === max}
          testID={testID ? `${testID}_aumentar` : undefined}
          style={[styles.botao, indice === max && styles.inativo]}
        >
          <Icone nome="add" cor={cores.azulPrimario} />
          <Text style={styles.botaoTexto}>Aumentar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: { gap: 10 },
  area: { gap: 6 },
  rotulo: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  valor: { fontSize: 20, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'center' },
  trilho: { height: 8, backgroundColor: cores.borda, borderRadius: 4, marginHorizontal: 12, marginTop: 8 },
  preenchido: { height: 8, backgroundColor: cores.azulPrimario, borderRadius: 4 },
  botaoTrilho: {
    position: 'absolute', top: -8, width: 24, height: 24, marginLeft: -12, borderRadius: 12,
    backgroundColor: cores.azulPrimario, borderWidth: 3, borderColor: cores.branco,
  },
  extremos: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  extremo: { fontSize: 14, color: cores.textoSecundario },
  botoes: { flexDirection: 'row', gap: 12 },
  botao: {
    flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center',
    minHeight: TOQUE_MINIMO, borderWidth: 2, borderColor: cores.azulPrimario, borderRadius: 10, backgroundColor: cores.branco,
  },
  botaoTexto: { color: cores.azulPrimario, fontWeight: '700', fontSize: 16 },
  inativo: { opacity: 0.45 },
});
