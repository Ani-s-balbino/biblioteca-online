// Componentes ligados a livros: capa, estrelas e cartão de livro dos carrosséis.
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { altCapa } from '../dados/livros';
import { useApp } from '../estado/AppContext';
import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';
import { formatarNota } from '../util/formatos';
import Botao from './Botao';
import Icone from './Icone';

// Capa desenhada (cor + título) com texto alternativo. Quando está dentro de um cartão
// clicável, o cartão já lê o título e o autor, e a capa não é lida separadamente.
export function CapaLivro({ livro, largura = 96, altura = 136, dentroDeBotao = false }) {
  return (
    <View
      style={[styles.capa, { backgroundColor: livro.cor, width: largura, height: altura }]}
      accessible={!dentroDeBotao}
      accessibilityRole="image"
      accessibilityLabel={altCapa(livro)}
      testID={`capa_${livro.id}`}
    >
      <Text style={[styles.capaTexto, { fontSize: largura < 70 ? 9 : 12 }]} numberOfLines={4} importantForAccessibility="no">{livro.titulo}</Text>
    </View>
  );
}

export function Estrelas({ nota, avaliacoes, tamanho = 20 }) {
  const cheias = Math.floor(nota);
  const meia = nota - cheias >= 0.5;
  const rotulo = avaliacoes != null
    ? `Nota ${formatarNota(nota)} de 5, ${avaliacoes} avaliações`
    : `Nota ${nota} de 5`;
  return (
    <View style={styles.estrelas} accessible accessibilityLabel={rotulo}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icone
          key={i}
          nome={i < cheias ? 'star' : i === cheias && meia ? 'star-half' : 'star-border'}
          tamanho={tamanho}
          cor="#A35F00"
        />
      ))}
      {avaliacoes != null && (
        <Text style={styles.nota}>
          {formatarNota(nota)} <Text style={styles.secundario}>({avaliacoes})</Text>
        </Text>
      )}
    </View>
  );
}

// Cartão de livro usado nos carrosséis e listas.
export function CartaoLivro({ livro, prefixoTeste = 'livro', horizontal = true }) {
  const router = useRouter();
  const { estaNaLista, alternarLista } = useApp();
  const naLista = estaNaLista(livro.id);

  function lista() {
    const adicionou = alternarLista(livro.id);
    anunciar(adicionou ? `${livro.titulo} adicionado à lista` : `${livro.titulo} removido da lista`);
  }

  return (
    <View style={[styles.cartao, horizontal ? styles.cartaoH : styles.cartaoV]}>
      <Pressable
        onPress={() => router.push(`/livro/${livro.id}`)}
        accessibilityRole="button"
        accessibilityLabel={`${livro.titulo}, de ${livro.autor}`}
        accessibilityHint="Abre os detalhes do livro"
        testID={`${prefixoTeste}_${livro.id}_abrir`}
        style={horizontal ? null : styles.linha}
      >
        <CapaLivro livro={livro} largura={horizontal ? 132 : 64} altura={horizontal ? 120 : 92} dentroDeBotao />
        <View style={horizontal ? styles.textosH : styles.textosV}>
          <Text style={styles.titulo} numberOfLines={2}>{livro.titulo}</Text>
          <Text style={styles.autor} numberOfLines={1}>{livro.autor}</Text>
        </View>
      </Pressable>
      <View style={horizontal ? styles.botoesH : styles.botoesV}>
        <Botao
          titulo="Emprestar"
          variante="sucesso"
          pequeno
          rotulo={`Emprestar ${livro.titulo}`}
          onPress={() => router.push(`/emprestimo/${livro.id}`)}
          testID={`${prefixoTeste}_${livro.id}_emprestar`}
          style={horizontal ? null : { flex: 1 }}
        />
        <Botao
          titulo={naLista ? 'Remover da lista' : 'Adicionar à lista'}
          variante="contorno"
          pequeno
          rotulo={`${naLista ? 'Remover da lista' : 'Adicionar à lista'}: ${livro.titulo}`}
          onPress={lista}
          testID={`${prefixoTeste}_${livro.id}_lista`}
          style={horizontal ? null : { flex: 1 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  capa: {
    borderRadius: 6, padding: 6, justifyContent: 'flex-end',
    borderRightWidth: 5, borderRightColor: 'rgba(0,0,0,0.25)',
  },
  capaTexto: { color: '#fff', fontWeight: '700' },
  estrelas: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  nota: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal, marginLeft: 6 },
  secundario: { color: cores.textoSecundario, fontWeight: '400' },
  cartao: { backgroundColor: cores.branco, borderRadius: 12, padding: 10, gap: 8 },
  cartaoH: { width: 152 },
  cartaoV: {},
  linha: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  textosH: { marginTop: 6, minHeight: 58 },
  textosV: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal },
  autor: { fontSize: 14, color: cores.textoSecundario },
  botoesH: { gap: 6 },
  botoesV: { flexDirection: 'row', gap: 8 },
});
