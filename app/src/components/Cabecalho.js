import { useIsFocused, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cores, TOQUE_MINIMO } from '../tema';
import { focarElemento } from '../util/acessibilidade';
import Icone from './Icone';

/**
 * Barra superior de todas as telas:
 * botão Voltar (quando existe tela anterior), título da tela e botão Ajuda.
 * Ao abrir a tela, o foco do TalkBack vai para o título.
 */
export default function Cabecalho({ navigation, route, options, back }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tituloRef = useRef(null);
  const titulo = options?.title ?? route?.name ?? '';
  const mostrarVoltar = !!back && options?.headerBackVisible !== false;
  const mostrarAjuda = route?.name !== 'ajuda';

  const focada = useIsFocused();

  // Sempre que a tela aparece (ou volta a aparecer), o foco vai para o título.
  useEffect(() => {
    if (focada) focarElemento(tituloRef);
  }, [focada, titulo]);

  return (
    <View style={[styles.barra, { paddingTop: insets.top + 4 }]}>
      {mostrarVoltar ? (
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          testID="cabecalho_voltar"
          style={styles.botao}
        >
          <Icone nome="arrow-back" />
        </Pressable>
      ) : (
        <View style={styles.botao} />
      )}
      <Text ref={tituloRef} accessibilityRole="header" style={styles.titulo} numberOfLines={2} testID="cabecalho_titulo">
        {titulo}
      </Text>
      {mostrarAjuda ? (
        <Pressable
          onPress={() => router.push('/ajuda')}
          accessibilityRole="button"
          accessibilityLabel="Ajuda"
          accessibilityHint="Abre os canais de atendimento"
          testID="cabecalho_ajuda"
          style={styles.botao}
        >
          <Icone nome="help-outline" cor={cores.azulPrimario} tamanho={28} />
        </Pressable>
      ) : (
        <View style={styles.botao} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.branco,
    paddingHorizontal: 4, paddingBottom: 4, borderBottomWidth: 1, borderBottomColor: '#E0E0E0',
  },
  botao: { width: TOQUE_MINIMO, height: TOQUE_MINIMO, alignItems: 'center', justifyContent: 'center' },
  titulo: { flex: 1, textAlign: 'center', fontSize: 19, fontWeight: '700', color: cores.textoPrincipal },
});
