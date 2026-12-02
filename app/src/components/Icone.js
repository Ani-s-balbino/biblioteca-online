import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

import { cores } from '../tema';

// Ícones são sempre decorativos: o leitor de tela lê o rótulo do botão, não o ícone.
export default function Icone({ nome, tamanho = 24, cor = cores.textoPrincipal, style }) {
  const Familia = nome === 'whatsapp' ? MaterialCommunityIcons : MaterialIcons;
  return (
    <Familia
      name={nome}
      size={tamanho}
      color={cor}
      style={style}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    />
  );
}
