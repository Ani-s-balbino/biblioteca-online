// Tela Minha Biblioteca (aba do menu inferior; não descrita no TCC)
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import { Cartao, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { CapaLivro, CartaoLivro } from '../../components/Livro';
import { buscarLivro, nomesFormato } from '../../dados/livros';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';
import { confirmar } from '../../util/confirmar';
import { formatarData } from '../../util/formatos';

export default function MinhaBiblioteca() {
  const router = useRouter();
  const { meus, devolver } = useApp();
  const ativos = meus.emprestimos.filter((e) => !e.devolvidoEm);
  const lista = meus.lista.map(buscarLivro).filter(Boolean);

  function aoDevolver(emp, livro) {
    confirmar('Devolver livro', `Confirmar a devolução de ${livro.titulo}?`, 'Devolver', () => {
      devolver(emp.id);
      anunciar(`${livro.titulo} devolvido. Ele aparece no histórico do Perfil.`);
    });
  }

  return (
    <Tela testID="tela_biblioteca">
      <Titulo>Empréstimos ativos</Titulo>
      {ativos.length === 0 && (
        <Cartao>
          <Paragrafo secundario>Você não tem empréstimos ativos.</Paragrafo>
          <Botao titulo="Procurar livros" variante="contorno" onPress={() => router.navigate('/home')} testID="biblioteca_procurar" />
        </Cartao>
      )}
      {ativos.map((emp) => {
        const livro = buscarLivro(emp.livroId);
        if (!livro) return null;
        return (
          <Cartao key={emp.id}>
            <View
              style={styles.linha}
              accessible
              accessibilityLabel={`${livro.titulo}, de ${livro.autor}. Formato: ${nomesFormato[emp.formato]}. Devolver até ${formatarData(emp.prazo)}`}
              testID={`biblioteca_emprestimo_${livro.id}`}
            >
              <CapaLivro livro={livro} largura={56} altura={80} />
              <View style={{ flex: 1 }}>
                <Text style={styles.titulo}>{livro.titulo}</Text>
                <Text style={styles.sub}>{livro.autor}</Text>
                <Text style={styles.sub}>Formato: {nomesFormato[emp.formato]}</Text>
                <Text style={styles.prazo}>Devolver até {formatarData(emp.prazo)}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Botao titulo="Detalhes" variante="contorno" pequeno style={{ flex: 1 }} rotulo={`Detalhes de ${livro.titulo}`}
                onPress={() => router.push(`/livro/${livro.id}`)} testID={`biblioteca_detalhes_${livro.id}`} />
              <Botao titulo="Devolver" variante="contorno" pequeno style={{ flex: 1 }} rotulo={`Devolver ${livro.titulo}`}
                onPress={() => aoDevolver(emp, livro)} testID={`biblioteca_devolver_${livro.id}`} />
            </View>
          </Cartao>
        );
      })}

      <Titulo>Minha lista</Titulo>
      {lista.length === 0 && (
        <Cartao>
          <Paragrafo secundario>Sua lista está vazia. Use o botão &ldquo;Adicionar à lista&rdquo; nos livros que quiser ler depois.</Paragrafo>
        </Cartao>
      )}
      {lista.map((livro) => <CartaoLivro key={livro.id} livro={livro} horizontal={false} prefixoTeste="minha_lista" />)}
    </Tela>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  titulo: { fontSize: 17, fontWeight: '700', color: cores.textoPrincipal },
  sub: { fontSize: 15, color: cores.textoSecundario },
  prazo: { fontSize: 15, color: cores.textoPrincipal, fontWeight: '600', marginTop: 2 },
});
