import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, raio, TOQUE_MINIMO } from '../tema';
import Icone from './Icone';

const variantes = {
  primario: { fundo: cores.azulPrimario, texto: cores.branco, borda: cores.azulPrimario },
  sucesso: { fundo: cores.verdeAcao, texto: cores.branco, borda: cores.verdeAcao },
  perigo: { fundo: cores.vermelhoErro, texto: cores.branco, borda: cores.vermelhoErro },
  contorno: { fundo: cores.branco, texto: cores.azulPrimario, borda: cores.azulPrimario },
};

/**
 * Botão acessível.
 * - titulo: texto visível
 * - rotulo: nome lido pelo leitor de tela, se precisar ser diferente do título
 * - dica: explica o que acontece ao tocar (TalkBack lê depois de uma pausa)
 * - testID: identificador para automação de testes (Appium, uiautodev)
 */
export default function Botao({
  titulo, onPress, variante = 'primario', rotulo, dica, testID, icone,
  desativado = false, carregando = false, pequeno = false, style, estado,
}) {
  const v = variantes[variante] || variantes.primario;
  const inativo = desativado || carregando;
  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={rotulo || titulo}
      accessibilityHint={dica}
      aria-disabled={inativo}
      aria-busy={carregando}
      aria-expanded={estado?.expanded}
      style={({ pressed }) => [
        styles.base,
        pequeno && styles.pequeno,
        { backgroundColor: v.fundo, borderColor: v.borda },
        inativo && styles.inativo,
        pressed && styles.pressionado,
        style,
      ]}
    >
      <View style={styles.conteudo}>
        {carregando ? (
          <ActivityIndicator color={v.texto} accessible={false} />
        ) : (
          icone && <Icone nome={icone} tamanho={pequeno ? 18 : 22} cor={v.texto} />
        )}
        <Text style={[styles.texto, pequeno && styles.textoPequeno, { color: v.texto }]}>{titulo}</Text>
      </View>
    </Pressable>
  );
}

// Link de texto (Azul Secundário, sublinhado). Passa no contraste sobre o fundo claro e sobre branco.
export function Link({ titulo, onPress, testID, dica, style, centralizado = true }) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="link"
      accessibilityLabel={titulo}
      accessibilityHint={dica}
      style={[styles.link, centralizado && { alignSelf: 'center' }, style]}
    >
      <Text style={styles.linkTexto}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: TOQUE_MINIMO,
    borderRadius: raio.medio,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  pequeno: { minHeight: TOQUE_MINIMO, paddingVertical: 6, paddingHorizontal: 12 },
  conteudo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  texto: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  textoPequeno: { fontSize: 15 },
  inativo: { opacity: 0.55 },
  pressionado: { opacity: 0.8 },
  link: { minHeight: TOQUE_MINIMO, justifyContent: 'center', paddingHorizontal: 8 },
  linkTexto: { color: cores.azulSecundario, textDecorationLine: 'underline', fontSize: 16, fontWeight: '600' },
});
