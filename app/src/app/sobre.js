// Tela de apresentação do aplicativo: o que é, de onde veio e como foi feito.
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import Botao from '../components/Botao';
import { Cartao, Paragrafo, Tela, Titulo } from '../components/Layout';
import { apresentacao } from '../config';
import { cores, raio } from '../tema';

const capa = require('../../assets/capa-biblioteca.png');

const recursos = [
  'Cadastro em 7 etapas, com busca de endereço pelo CEP',
  'Livros digitais, audiolivros e em braile no mesmo catálogo',
  'Clubes de leitura com agenda e chat',
  'Funciona com TalkBack, com teclado e com aumento de fonte',
  'Os dados ficam no próprio celular, sem servidor',
];

export default function Sobre() {
  const router = useRouter();
  return (
    <Tela testID="tela_sobre">
      <Image
        source={capa}
        style={styles.capa}
        resizeMode="cover"
        accessible
        accessibilityRole="image"
        accessibilityLabel="Capa do aplicativo: uma menina de cabelos cacheados lendo um livro em uma biblioteca"
        testID="sobre_capa"
      />
      <Titulo>Biblioteca Online</Titulo>
      <Paragrafo>
        Aplicativo de empréstimo de livros e de clubes de leitura, feito para ser usado por qualquer pessoa, com ou sem leitor de tela.
      </Paragrafo>

      <Cartao testID="sobre_projeto">
        <Text style={styles.rotulo}>Sobre o projeto</Text>
        <Text style={styles.valor}>{apresentacao.curso}</Text>
        <Text style={styles.valor}>{apresentacao.instituicao}</Text>
        {apresentacao.autor ? <Text style={styles.valor}>Autor: {apresentacao.autor}</Text> : null}
        <Text style={styles.valor}>Ano: {apresentacao.ano}</Text>
      </Cartao>

      <Cartao testID="sobre_recursos">
        <Text style={styles.rotulo}>O que o aplicativo faz</Text>
        {recursos.map((r) => (
          <Text key={r} style={styles.item}>• {r}</Text>
        ))}
      </Cartao>

      <Cartao testID="sobre_tecnologias">
        <Text style={styles.rotulo}>Tecnologias</Text>
        <Text style={styles.valor}>React Native com Expo, em JavaScript. Testes com Jest, Testing Library e Playwright.</Text>
      </Cartao>

      <View style={styles.acoes}>
        <Botao titulo="Voltar" variante="contorno" onPress={() => router.back()} testID="sobre_voltar" />
      </View>
    </Tela>
  );
}

const styles = StyleSheet.create({
  capa: { width: '100%', aspectRatio: 4 / 5, borderRadius: raio.grande, backgroundColor: cores.linha },
  rotulo: { fontSize: 14, fontWeight: '700', color: cores.textoSecundario, textTransform: 'uppercase', letterSpacing: 0.5 },
  valor: { fontSize: 17, color: cores.textoPrincipal, lineHeight: 25 },
  item: { fontSize: 17, color: cores.textoPrincipal, lineHeight: 25 },
  acoes: { marginTop: 4 },
});
