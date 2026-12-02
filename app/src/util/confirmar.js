import { Alert, Platform } from 'react-native';

// Pergunta antes de uma ação (ex.: devolver livro, sair).
// No celular usa o diálogo do Android; no navegador (web), window.confirm.
export function confirmar(titulo, mensagem, textoOk, aoConfirmar) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titulo}\n${mensagem}`)) aoConfirmar();
    return;
  }
  Alert.alert(titulo, mensagem, [
    { text: 'Cancelar', style: 'cancel' },
    { text: textoOk, onPress: aoConfirmar },
  ]);
}
