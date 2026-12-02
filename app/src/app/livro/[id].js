// Tela de Detalhes do Livro
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Ajustavel from '../../components/Ajustavel';
import Botao from '../../components/Botao';
import Campo from '../../components/Campo';
import { Aviso, Cartao, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { CapaLivro, Estrelas } from '../../components/Livro';
import { buscarLivro, nomesFormato } from '../../dados/livros';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';
import { formatarData } from '../../util/formatos';

const NOTAS = ['1 estrela', '2 estrelas', '3 estrelas', '4 estrelas', '5 estrelas'];

export default function DetalhesLivro() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const livro = buscarLivro(id);
  const { estado, estaNaLista, alternarLista, emprestimoAtivo, adicionarResenha } = useApp();
  const [escrevendo, setEscrevendo] = useState(false);
  const [nota, setNota] = useState(4);
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  if (!livro) return <Tela><Paragrafo>Livro não encontrado.</Paragrafo></Tela>;

  const naLista = estaNaLista(livro.id);
  const ativo = emprestimoAtivo(livro.id);
  const resenhas = estado.resenhas[livro.id] || [];

  function lista() {
    const adicionou = alternarLista(livro.id);
    anunciar(adicionou ? 'Adicionado à lista' : 'Removido da lista');
  }

  function enviarResenha() {
    if (texto.trim().length < 5) {
      setErro('Escreva pelo menos uma frase curta.');
      return;
    }
    adicionarResenha(livro.id, nota + 1, texto);
    setErro('');
    setTexto('');
    setEscrevendo(false);
    setAviso('Resenha publicada. Ela também aparece em Perfil, Minhas resenhas.');
  }

  return (
    <Tela testID="tela_detalhes_livro">
      <View style={styles.topo}>
        <CapaLivro livro={livro} largura={104} altura={150} />
        <View style={{ flex: 1, gap: 6 }}>
          <Titulo nivel={1} testID="detalhes_titulo">{livro.titulo}</Titulo>
          <Text style={styles.autor}>{livro.autor}</Text>
          <Estrelas nota={livro.nota} avaliacoes={livro.avaliacoes} />
          <View style={styles.etiquetas} accessible accessibilityLabel={`Formatos: ${livro.formatos.map((f) => nomesFormato[f]).join(', ')}`}>
            {livro.formatos.map((f) => <Text key={f} style={styles.etiqueta}>{nomesFormato[f]}</Text>)}
          </View>
        </View>
      </View>

      <Titulo>Sinopse</Titulo>
      <Paragrafo testID="detalhes_sinopse">{livro.sinopse}</Paragrafo>
      <Paragrafo secundario>Gêneros: {livro.generos.join(', ')}</Paragrafo>

      {ativo ? (
        <Aviso tipo="sucesso" anunciarAoMostrar={false}
          texto={`Você está com este livro (${nomesFormato[ativo.formato]}). Devolva até ${formatarData(ativo.prazo)}.`} />
      ) : (
        <Botao titulo="Emprestar" variante="sucesso" onPress={() => router.push(`/emprestimo/${livro.id}`)} testID="detalhes_emprestar" />
      )}
      <Botao titulo={naLista ? 'Remover da lista' : 'Adicionar à lista'} variante="contorno" onPress={lista} testID="detalhes_lista" />

      <Titulo>Resenhas</Titulo>
      <Aviso tipo="sucesso" texto={aviso} testID="detalhes_resenha_aviso" />
      {resenhas.length === 0 && <Paragrafo secundario>Ainda não há resenhas. Seja a primeira pessoa a avaliar.</Paragrafo>}
      {resenhas.map((r) => (
        <Cartao key={r.id} style={{ gap: 4 }}>
          <View accessible accessibilityLabel={`${r.autor}, ${r.nota} de 5 estrelas: ${r.texto}`}>
            <Text style={styles.resenhaAutor}>{r.autor}</Text>
            <Estrelas nota={r.nota} tamanho={16} />
            <Text style={styles.resenhaTexto}>{r.texto}</Text>
          </View>
        </Cartao>
      ))}

      {escrevendo ? (
        <Cartao>
          <Titulo>Sua resenha</Titulo>
          <Ajustavel rotulo="Sua nota" opcoes={NOTAS} indice={nota} aoMudar={setNota} testID="resenha_nota" />
          <Campo rotulo="Comentário" valor={texto} aoMudar={setTexto} placeholder="O que achou do livro?" multiline erro={erro} testID="resenha_texto" />
          <Botao titulo="Publicar resenha" onPress={enviarResenha} testID="resenha_publicar" />
          <Botao titulo="Cancelar" variante="contorno" onPress={() => setEscrevendo(false)} testID="resenha_cancelar" />
        </Cartao>
      ) : (
        <Botao titulo="Escrever resenha" variante="contorno" icone="edit" onPress={() => { setEscrevendo(true); setAviso(''); }} testID="detalhes_escrever_resenha" />
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  topo: { flexDirection: 'row', gap: 16 },
  autor: { fontSize: 17, color: cores.textoSecundario },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  etiqueta: { fontSize: 13, fontWeight: '700', color: cores.secundario, backgroundColor: cores.primarioClaro, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  resenhaAutor: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal },
  resenhaTexto: { fontSize: 16, color: cores.textoPrincipal, lineHeight: 23, marginTop: 4 },
});
