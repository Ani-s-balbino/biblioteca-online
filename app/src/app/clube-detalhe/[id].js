// Tela do Clube Literário – clube selecionado (agenda e chat ao vivo)
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import Chat from '../../components/Chat';
import Icone from '../../components/Icone';
import { Cartao, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { buscarClube } from '../../dados/clubes';
import { buscarLivro } from '../../dados/livros';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';
import { confirmar } from '../../util/confirmar';

export default function ClubeSelecionado() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const clube = buscarClube(id);
  const { estado, participaDo, participar, sairDoClube, enviarMensagem } = useApp();

  if (!clube) {
    return <Tela><Paragrafo>Clube não encontrado.</Paragrafo></Tela>;
  }
  const membro = participaDo(clube.id);
  const livro = buscarLivro(clube.livroDoMes);
  const mensagens = estado.mensagens[clube.id] || [];

  function sair() {
    confirmar('Sair do clube', `Quer mesmo sair do ${clube.nome}?`, 'Sair', () => {
      sairDoClube(clube.id);
      anunciar(`Você saiu do ${clube.nome}`);
      router.back();
    });
  }

  return (
    <Tela testID="tela_clube_selecionado">
      <Stack.Screen options={{ title: clube.nome }} />
      <Cartao>
        <Paragrafo>{clube.descricao}</Paragrafo>
        {livro && (
          <Botao titulo={`Livro do mês: ${livro.titulo}`} variante="contorno" pequeno
            onPress={() => router.push(`/livro/${livro.id}`)} testID="clube_livro_do_mes" />
        )}
      </Cartao>

      <Titulo>Agenda de encontros e leituras</Titulo>
      <Cartao>
        {clube.agenda.map((a) => (
          <View key={a.id} style={styles.agenda} accessible accessibilityLabel={`${a.data}. ${a.texto}`}>
            <Icone nome="event" cor={cores.azulPrimario} />
            <View style={{ flex: 1 }}>
              <Text style={styles.data}>{a.data}</Text>
              <Text style={styles.texto}>{a.texto}</Text>
            </View>
          </View>
        ))}
      </Cartao>

      <Titulo>Chat ao vivo</Titulo>
      {membro ? (
        <>
          <Chat
            mensagens={mensagens}
            aoEnviar={(texto, aoResponder) => enviarMensagem({ tipo: 'clube', id: clube.id }, texto, aoResponder)}
            prefixoTeste="clube_chat"
          />
          <Botao titulo="Sair do Clube" variante="perigo" onPress={sair} testID="clube_sair" />
        </>
      ) : (
        <Cartao>
          <Paragrafo secundario>Participe do clube para ler e enviar mensagens no chat.</Paragrafo>
          <Botao titulo="Participar" onPress={() => { participar(clube.id); anunciar(`Você entrou no ${clube.nome}`); }} testID="clube_participar" />
        </Cartao>
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  agenda: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  data: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal },
  texto: { fontSize: 15, color: cores.textoSecundario, lineHeight: 21 },
});
