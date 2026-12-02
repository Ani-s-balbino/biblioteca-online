import { forwardRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { cores, TOQUE_MINIMO } from '../tema';
import Icone from './Icone';

/**
 * Campo de texto com rótulo visível acima, mensagem de erro abaixo
 * e, para senhas, o botão Mostrar/Ocultar senha.
 * O leitor de tela lê: "Rótulo, caixa de edição" e, se houver, o erro.
 */
const Campo = forwardRef(function Campo(
  { rotulo, valor, aoMudar, placeholder, erro, senha = false, testID, dica, multiline = false, style, ...resto },
  ref,
) {
  const [mostrar, setMostrar] = useState(false);
  const rotuloLido = erro ? `${rotulo}. Erro: ${erro}` : rotulo;

  return (
    <View style={[styles.grupo, style]}>
      <Text style={styles.rotulo} importantForAccessibility="no" accessibilityElementsHidden aria-hidden>
        {rotulo}
      </Text>
      <View style={[styles.caixa, erro && styles.caixaErro, multiline && styles.caixaMulti]}>
        <TextInput
          ref={ref}
          value={valor}
          onChangeText={aoMudar}
          placeholder={placeholder}
          placeholderTextColor={cores.textoSecundario}
          secureTextEntry={senha && !mostrar}
          multiline={multiline}
          testID={testID}
          accessibilityLabel={rotuloLido}
          accessibilityHint={dica}
          style={[styles.input, multiline && styles.inputMulti]}
          {...resto}
        />
        {senha && (
          <Pressable
            onPress={() => setMostrar((m) => !m)}
            accessibilityRole="button"
            accessibilityLabel={mostrar ? 'Ocultar senha' : 'Mostrar senha'}
            testID={testID ? `${testID}_mostrar` : undefined}
            style={styles.olho}
          >
            <Icone nome={mostrar ? 'visibility-off' : 'visibility'} cor={cores.textoSecundario} />
          </Pressable>
        )}
      </View>
      {!!erro && (
        <Text style={styles.erro} accessibilityLiveRegion="polite" testID={testID ? `${testID}_erro` : undefined}>
          {erro}
        </Text>
      )}
    </View>
  );
});

export default Campo;

const styles = StyleSheet.create({
  grupo: { gap: 6 },
  rotulo: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  caixa: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: 10,
    backgroundColor: cores.branco,
    minHeight: TOQUE_MINIMO + 4,
  },
  caixaErro: { borderColor: cores.vermelhoErro },
  caixaMulti: { alignItems: 'flex-start' },
  input: { flex: 1, fontSize: 17, color: cores.textoPrincipal, paddingHorizontal: 12, paddingVertical: 10 },
  inputMulti: { minHeight: 110, textAlignVertical: 'top' },
  olho: { width: TOQUE_MINIMO, height: TOQUE_MINIMO, alignItems: 'center', justifyContent: 'center' },
  erro: { color: cores.vermelhoErro, fontSize: 15, fontWeight: '600' },
});
