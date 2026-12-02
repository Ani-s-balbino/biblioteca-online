// Tela Home
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import Campo from '../../components/Campo';
import Icone from '../../components/Icone';
import { Paragrafo, Tela, Titulo } from '../../components/Layout';
import { CartaoLivro } from '../../components/Livro';
import { clubes } from '../../dados/clubes';
import { buscarLivro, livros } from '../../dados/livros';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';
import { plural } from '../../util/formatos';

function semAcento(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function Carrossel({ titulo, itens, prefixo }) {
  return (
    <View style={{ gap: 10 }}>
      <Titulo>{titulo}</Titulo>
      <FlatList
        horizontal
        data={itens}
        keyExtractor={(l) => l.id}
        renderItem={({ item }) => <CartaoLivro livro={item} prefixoTeste={prefixo} />}
        contentContainerStyle={{ gap: 12, paddingRight: 16 }}
        showsHorizontalScrollIndicator={false}
        testID={`${prefixo}_carrossel`}
      />
    </View>
  );
}

export default function Home() {
  const router = useRouter();
  const { usuario } = useApp();
  const [busca, setBusca] = useState('');

  const novidades = useMemo(() => livros.filter((l) => l.novidade), []);
  const maisEmprestados = useMemo(() => [...livros].sort((a, b) => b.emprestimos - a.emprestimos).slice(0, 6), []);
  // Recomendações pelos gêneros escolhidos no cadastro.
  const recomendados = useMemo(() => {
    const gostos = [...(usuario?.generos || []), ...(usuario?.especiais || [])];
    return livros.filter((l) => l.generos.some((g) => gostos.includes(g))).slice(0, 8);
  }, [usuario]);

  const resultados = useMemo(() => {
    const q = semAcento(busca.trim());
    if (!q) return null;
    return livros.filter((l) => semAcento(`${l.titulo} ${l.autor} ${l.generos.join(' ')}`).includes(q));
  }, [busca]);

  // Anuncia o número de resultados depois que a pessoa para de digitar.
  useEffect(() => {
    if (!resultados) return;
    const t = setTimeout(() => anunciar(plural(resultados.length, 'resultado', 'resultados')), 900);
    return () => clearTimeout(t);
  }, [resultados]);

  return (
    <Tela testID="tela_home">
      <Campo
        rotulo="Pesquisar"
        valor={busca}
        aoMudar={setBusca}
        placeholder="Buscar livros, autores ou categorias"
        returnKeyType="search"
        testID="home_busca"
      />

      {resultados ? (
        <View style={{ gap: 12 }}>
          <Titulo>{plural(resultados.length, 'resultado', 'resultados')}</Titulo>
          {resultados.length === 0 && <Paragrafo secundario>Nenhum livro encontrado. Tente outro título, autor ou gênero.</Paragrafo>}
          {resultados.map((l) => <CartaoLivro key={l.id} livro={l} horizontal={false} prefixoTeste="busca" />)}
        </View>
      ) : (
        <>
          <Carrossel titulo="Novidades" itens={novidades} prefixo="novidades" />
          <Carrossel titulo="Mais Emprestados" itens={maisEmprestados} prefixo="populares" />
          {recomendados.length > 0 && <Carrossel titulo="Recomendados para você" itens={recomendados} prefixo="recomendados" />}
          <View style={{ gap: 10 }}>
            <Titulo>Destaques do Clube Literário</Titulo>
            {clubes.slice(0, 3).map((c) => {
              const livro = buscarLivro(c.livroDoMes);
              return (
                <Pressable
                  key={c.id}
                  onPress={() => router.push(`/clube-detalhe/${c.id}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`${c.nome}. Próximo encontro: ${c.agenda[0].data}. Livro do mês: ${livro?.titulo}`}
                  accessibilityHint="Abre o clube"
                  testID={`destaque_clube_${c.id}`}
                  style={styles.clube}
                >
                  <View style={[styles.clubeIcone, { backgroundColor: c.cor }]}>
                    <Icone nome="groups" cor={cores.branco} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.clubeNome}>{c.nome}</Text>
                    <Text style={styles.clubeTexto}>Próximo encontro: {c.agenda[0].data}</Text>
                    <Text style={styles.clubeTexto}>Livro do mês: {livro?.titulo}</Text>
                  </View>
                  <Icone nome="chevron-right" cor={cores.textoSecundario} />
                </Pressable>
              );
            })}
          </View>
        </>
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  clube: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: cores.branco, borderRadius: 12, padding: 12, minHeight: 72 },
  clubeIcone: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  clubeNome: { fontSize: 17, fontWeight: '700', color: cores.textoPrincipal },
  clubeTexto: { fontSize: 15, color: cores.textoSecundario },
});
