import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cores, TOQUE_MINIMO } from '../tema';
import { focarElemento } from '../util/acessibilidade';
import Botao from './Botao';
import CaixaSelecao from './CaixaSelecao';
import Campo from './Campo';
import Icone from './Icone';

/**
 * Lista de seleção (dropdown) acessível.
 * Ao tocar, abre uma janela com as opções como botões de opção (radio).
 * opcoes: lista de textos ou de objetos { valor, rotulo }.
 */
export default function Seletor({
  rotulo, valor, opcoes, aoEscolher, placeholder = 'Selecione', testID, erro, carregando = false, desativado = false,
}) {
  const [aberto, setAberto] = useState(false);
  const [filtro, setFiltro] = useState('');
  const botaoRef = useRef(null);
  const tituloRef = useRef(null);

  const lista = useMemo(
    () => opcoes.map((o) => (typeof o === 'string' ? { valor: o, rotulo: o } : o)),
    [opcoes],
  );
  const filtrada = useMemo(() => {
    const f = filtro.trim().toLowerCase();
    return f ? lista.filter((o) => o.rotulo.toLowerCase().includes(f)) : lista;
  }, [lista, filtro]);
  const selecionada = lista.find((o) => o.valor === valor);
  const textoValor = selecionada ? selecionada.rotulo : placeholder;

  function abrir() {
    setFiltro('');
    setAberto(true);
    focarElemento(tituloRef, 600);
  }
  function fechar() {
    setAberto(false);
    focarElemento(botaoRef, 500);
  }
  function escolher(o) {
    aoEscolher(o.valor);
    fechar();
  }

  const lido = `${rotulo}, ${selecionada ? selecionada.rotulo : 'nenhuma opção selecionada'}${erro ? `. Erro: ${erro}` : ''}`;

  return (
    <View style={styles.grupo}>
      <Text style={styles.rotulo} importantForAccessibility="no" accessibilityElementsHidden aria-hidden>
        {rotulo}
      </Text>
      <Pressable
        ref={botaoRef}
        onPress={abrir}
        disabled={desativado || carregando}
        testID={testID}
        accessibilityRole="combobox"
        accessibilityLabel={lido}
        accessibilityHint="Toque duas vezes para escolher"
        aria-expanded={aberto}
        aria-disabled={desativado || carregando}
        aria-busy={carregando}
        style={[styles.caixa, erro && styles.caixaErro, (desativado || carregando) && { opacity: 0.6 }]}
      >
        <Text style={[styles.valor, !selecionada && styles.placeholder]} numberOfLines={1}>
          {carregando ? 'Carregando...' : textoValor}
        </Text>
        {carregando ? <ActivityIndicator accessible={false} /> : <Icone nome="arrow-drop-down" tamanho={28} cor={cores.textoSecundario} />}
      </Pressable>
      {!!erro && <Text style={styles.erro} accessibilityLiveRegion="polite">{erro}</Text>}

      <Modal visible={aberto} animationType="slide" onRequestClose={fechar}>
        <SafeAreaView style={styles.modal}>
          <View style={styles.topo}>
            <Text ref={tituloRef} accessibilityRole="header" style={styles.titulo}>
              Escolha: {rotulo}
            </Text>
            <Pressable
              onPress={fechar}
              accessibilityRole="button"
              accessibilityLabel="Fechar"
              testID={testID ? `${testID}_fechar` : undefined}
              style={styles.fechar}
            >
              <Icone nome="close" />
            </Pressable>
          </View>
          {lista.length > 12 && (
            <Campo
              rotulo="Filtrar opções"
              valor={filtro}
              aoMudar={setFiltro}
              placeholder="Digite para filtrar"
              testID={testID ? `${testID}_filtro` : undefined}
              style={{ marginHorizontal: 16, marginBottom: 8 }}
            />
          )}
          <FlatList
            data={filtrada}
            keyExtractor={(o) => String(o.valor)}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.vazio}>Nenhuma opção encontrada.</Text>}
            renderItem={({ item }) => (
              <CaixaSelecao
                tipo="radio"
                rotulo={item.rotulo}
                marcado={item.valor === valor}
                aoAlternar={() => escolher(item)}
                testID={testID ? `${testID}_opcao_${item.valor}` : undefined}
              />
            )}
          />
          <View style={{ padding: 16 }}>
            <Botao titulo="Cancelar" variante="contorno" onPress={fechar} />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: { gap: 6 },
  rotulo: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  caixa: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8,
    borderWidth: 2, borderColor: cores.borda, borderRadius: 10, backgroundColor: cores.branco,
    minHeight: TOQUE_MINIMO + 4, paddingLeft: 12, paddingRight: 6,
  },
  caixaErro: { borderColor: cores.vermelhoErro },
  valor: { fontSize: 17, color: cores.textoPrincipal, flex: 1 },
  placeholder: { color: cores.textoSecundario },
  erro: { color: cores.vermelhoErro, fontSize: 15, fontWeight: '600' },
  modal: { flex: 1, backgroundColor: cores.branco },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  titulo: { fontSize: 20, fontWeight: '700', color: cores.textoPrincipal, flex: 1 },
  fechar: { width: TOQUE_MINIMO, height: TOQUE_MINIMO, alignItems: 'center', justifyContent: 'center' },
  vazio: { fontSize: 16, color: cores.textoSecundario, padding: 16 },
});
