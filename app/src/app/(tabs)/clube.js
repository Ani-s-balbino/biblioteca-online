// Tela do Clube Literário – lista de clubes disponíveis
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import Icone from '../../components/Icone';
import { Cartao, Tela, Titulo } from '../../components/Layout';
import { clubes } from '../../dados/clubes';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';

export default function ClubeLiterario() {
  const router = useRouter();
  const { participaDo, participar } = useApp();

  function aoParticipar(clube) {
    participar(clube.id);
    anunciar(`Você entrou no ${clube.nome}`);
    router.push(`/clube-detalhe/${clube.id}`);
  }

  return (
    <Tela testID="tela_clubes">
      <Titulo>Clubes disponíveis</Titulo>
      {clubes.map((c) => {
        const membro = participaDo(c.id);
        return (
          <Cartao key={c.id} testID={`clube_${c.id}`}>
            <View style={styles.linha} accessible accessibilityLabel={`${c.nome}. ${c.descricao}${membro ? ' Você participa deste clube.' : ''}`}>
              <View style={[styles.imagem, { backgroundColor: c.cor }]}>
                <Icone nome="groups" tamanho={30} cor={cores.branco} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>{c.nome}</Text>
                <Text style={styles.descricao}>{c.descricao}</Text>
                {membro && <Text style={styles.membro}>Você participa</Text>}
              </View>
            </View>
            {membro ? (
              <Botao titulo="Abrir clube" variante="contorno" rotulo={`Abrir ${c.nome}`}
                onPress={() => router.push(`/clube-detalhe/${c.id}`)} testID={`clube_${c.id}_abrir`} />
            ) : (
              <Botao titulo="Participar" rotulo={`Participar do ${c.nome}`}
                onPress={() => aoParticipar(c)} testID={`clube_${c.id}_participar`} />
            )}
          </Cartao>
        );
      })}
    </Tela>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  imagem: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  nome: { fontSize: 18, fontWeight: '700', color: cores.textoPrincipal },
  descricao: { fontSize: 15, color: cores.textoSecundario, lineHeight: 21 },
  membro: { fontSize: 14, color: cores.verdeAcao, fontWeight: '700', marginTop: 2 },
});
