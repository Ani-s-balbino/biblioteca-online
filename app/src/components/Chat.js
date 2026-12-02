import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, TOQUE_MINIMO } from '../tema';
import { anunciar } from '../util/acessibilidade';
import Campo from './Campo';
import Icone from './Icone';

/**
 * Chat ao vivo. Cada mensagem é lida como "Autor: texto".
 * Mensagens novas de outras pessoas são anunciadas pelo leitor de tela.
 */
export default function Chat({ mensagens, aoEnviar, prefixoTeste = 'chat', vazio = 'Nenhuma mensagem ainda.' }) {
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');

  function enviar() {
    if (!texto.trim()) {
      setErro('Escreva uma mensagem antes de enviar.');
      return;
    }
    setErro('');
    aoEnviar(texto, (resposta) => anunciar(`Nova mensagem de ${resposta.autor}: ${resposta.texto}`));
    setTexto('');
    anunciar('Mensagem enviada');
  }

  return (
    <View style={styles.area}>
      <View style={styles.lista} testID={`${prefixoTeste}_mensagens`}>
        {mensagens.length === 0 && <Text style={styles.vazio}>{vazio}</Text>}
        {mensagens.map((m) => (
          <View
            key={m.id}
            accessible
            accessibilityLabel={`${m.minha ? 'Você' : m.autor}: ${m.texto}`}
            style={[styles.msg, m.minha ? styles.minha : styles.outra]}
          >
            <Text style={styles.autor}>{m.minha ? 'Você' : m.autor}</Text>
            <Text style={styles.texto}>{m.texto}</Text>
          </View>
        ))}
      </View>
      <View style={styles.envio}>
        <Campo
          rotulo="Mensagem"
          valor={texto}
          aoMudar={setTexto}
          placeholder="Escreva uma mensagem"
          erro={erro}
          testID={`${prefixoTeste}_campo`}
          style={{ flex: 1 }}
          returnKeyType="send"
          onSubmitEditing={enviar}
        />
        <Pressable
          onPress={enviar}
          accessibilityRole="button"
          accessibilityLabel="Enviar mensagem"
          testID={`${prefixoTeste}_enviar`}
          style={styles.botaoEnviar}
        >
          <Icone nome="send" cor={cores.branco} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: { gap: 12 },
  lista: { backgroundColor: cores.branco, borderRadius: 12, padding: 12, gap: 8 },
  vazio: { fontSize: 16, color: cores.textoSecundario },
  msg: { padding: 10, borderRadius: 10, maxWidth: '88%' },
  outra: { backgroundColor: cores.fundoClaro, alignSelf: 'flex-start' },
  minha: { backgroundColor: cores.azulClaro, alignSelf: 'flex-end' },
  autor: { fontSize: 14, fontWeight: '700', color: cores.azulPrimario },
  texto: { fontSize: 16, color: cores.textoPrincipal, lineHeight: 22 },
  envio: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  botaoEnviar: {
    width: TOQUE_MINIMO + 4, height: TOQUE_MINIMO + 4, borderRadius: 10,
    backgroundColor: cores.azulPrimario, alignItems: 'center', justifyContent: 'center',
  },
});
