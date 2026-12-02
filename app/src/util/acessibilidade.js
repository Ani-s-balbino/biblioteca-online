import { AccessibilityInfo, findNodeHandle, Platform } from 'react-native';

// Guarda a referência no carregamento do módulo. Assim o temporizador não tenta
// carregar o módulo de novo depois que a tela (ou o teste) já foi encerrada.
const LeitorDeTela = AccessibilityInfo;

// Faz o leitor de tela (TalkBack) falar uma mensagem.
export function anunciar(mensagem) {
  if (!mensagem) return;
  // Pequeno atraso para não ser cortado pela fala da mudança de tela.
  setTimeout(() => LeitorDeTela.announceForAccessibility(mensagem), 150);
}

// Move o foco do leitor de tela para um elemento (ex.: o título da tela).
export function focarElemento(ref, atraso = 450) {
  setTimeout(() => {
    try {
      if (!ref?.current || Platform.OS === 'web') return;
      const no = findNodeHandle(ref.current);
      if (no) LeitorDeTela.setAccessibilityFocus(no);
    } catch {
      // Se não for possível mover o foco, o TalkBack segue o comportamento padrão.
    }
  }, atraso);
}
