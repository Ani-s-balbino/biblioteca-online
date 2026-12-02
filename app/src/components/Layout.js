// Peças simples de layout usadas em todas as telas.
import { forwardRef, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';
import Icone from './Icone';

// Área rolável com o fundo claro do protótipo.
export const Tela = forwardRef(function Tela({ children, style, testID }, ref) {
  return (
    <ScrollView
      ref={ref}
      testID={testID}
      style={styles.tela}
      contentContainerStyle={[styles.conteudo, style]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
});

// Cartão branco, para agrupar campos e textos. O Azul Secundário já tem contraste sobre o fundo claro.
export function Cartao({ children, style, testID }) {
  return <View style={[styles.cartao, style]} testID={testID}>{children}</View>;
}

// Título de seção. O TalkBack anuncia como "título" e permite pular entre eles.
export const Titulo = forwardRef(function Titulo({ children, style, nivel = 2, testID }, ref) {
  return (
    <Text ref={ref} accessibilityRole="header" testID={testID} style={[nivel === 1 ? styles.titulo1 : styles.titulo2, style]}>
      {children}
    </Text>
  );
});

export function Paragrafo({ children, style, secundario = false, testID }) {
  return <Text testID={testID} style={[styles.paragrafo, secundario && styles.secundario, style]}>{children}</Text>;
}

// Mensagem de erro, sucesso ou informação. É anunciada automaticamente ao aparecer.
export function Aviso({ tipo = 'info', texto, testID, anunciarAoMostrar = true }) {
  useEffect(() => {
    if (texto && anunciarAoMostrar) anunciar(texto);
  }, [texto, anunciarAoMostrar]);
  if (!texto) return null;
  const estilo = { erro: styles.avisoErro, sucesso: styles.avisoSucesso, info: styles.avisoInfo }[tipo];
  const icone = { erro: 'error', sucesso: 'check-circle', info: 'info' }[tipo];
  const cor = { erro: cores.vermelhoErro, sucesso: cores.verdeAcao, info: cores.azulPrimario }[tipo];
  return (
    <View style={[styles.aviso, estilo]} accessible accessibilityLiveRegion="polite" testID={testID}>
      <Icone nome={icone} cor={cor} />
      <Text style={[styles.avisoTexto, tipo === 'erro' && { color: cores.vermelhoErro, fontWeight: '700' }]}>{texto}</Text>
    </View>
  );
}

// Indicador "Etapa X de 7" do cadastro.
export function Etapas({ atual, total = 7 }) {
  return (
    <View style={styles.etapas} accessible accessibilityLabel={`Etapa ${atual} de ${total}`} testID="cadastro_etapa">
      <Text style={styles.etapasTexto}>Etapa {atual} de {total}</Text>
      <View style={styles.marcadores}>
        {Array.from({ length: total }).map((_, i) => (
          <View key={i} style={[styles.marcador, i < atual && styles.marcadorAtivo]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundoClaro },
  conteudo: { padding: 16, gap: 16, paddingBottom: 40 },
  cartao: {
    backgroundColor: cores.branco, borderRadius: 12, padding: 16, gap: 12,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1,
  },
  titulo1: { fontSize: 24, fontWeight: '700', color: cores.textoPrincipal },
  titulo2: { fontSize: 20, fontWeight: '700', color: cores.textoPrincipal },
  paragrafo: { fontSize: 17, lineHeight: 25, color: cores.textoPrincipal },
  secundario: { color: cores.textoSecundario, fontSize: 16 },
  aviso: { flexDirection: 'row', gap: 10, padding: 12, borderRadius: 10, alignItems: 'flex-start' },
  avisoErro: { backgroundColor: cores.vermelhoClaro },
  avisoSucesso: { backgroundColor: cores.verdeClaro },
  avisoInfo: { backgroundColor: cores.azulClaro },
  avisoTexto: { flex: 1, fontSize: 16, lineHeight: 23, color: cores.textoPrincipal },
  etapas: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  etapasTexto: { fontSize: 15, color: cores.textoSecundario, fontWeight: '600' },
  marcadores: { flexDirection: 'row', gap: 5 },
  marcador: { width: 18, height: 6, borderRadius: 3, backgroundColor: '#CFD8DC' },
  marcadorAtivo: { backgroundColor: cores.azulPrimario },
});
