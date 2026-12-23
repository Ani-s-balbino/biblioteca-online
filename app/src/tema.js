// Cores do protótipo (WCAG 2.1) e medidas usadas em todo o aplicativo.
export const cores = {
  // Ameixa e Cacau: identidade editorial acolhedora, mantendo a leitura em primeiro plano.
  primario: '#6D3F67', // botões principais e ações primárias: 8,21:1 com texto branco
  secundario: '#654637', // links e detalhes terrosos; verificar o par no componente antes de usar como texto
  verdeAcao: '#36664F', // confirmação e sucesso: 6,62:1 com texto branco
  vermelhoErro: '#A02F42', // alertas e erros: 7,05:1 com texto branco
  fundoClaro: '#FBF7F6', // papel marfim rosado
  superficie: '#FFFCFB',
  textoPrincipal: '#30242D', // texto sobre fundo: 13,94:1
  textoSecundario: '#62545F', // texto auxiliar sobre fundo: 6,68:1
  branco: '#FFFFFF',
  borda: '#7D6C78',
  bordaClara: '#7D6C78',
  linha: '#D7C7D0',
  primarioClaro: '#E8DCE8',
  rosaAntigo: '#9C4568',
  rosaClaro: '#F3E1E8',
  lavanda: '#5D4770',
  lavandaClaro: '#EBE4F1',
  dourado: '#805B1D',
  douradoClaro: '#F5E9C9',
  azulInformacao: '#365C83',
  azulClaro: '#E5EDF5',
  verdeClaro: '#E3EFE8',
  vermelhoClaro: '#F7E3E6',
};

// Tamanho mínimo de área de toque recomendado (48 x 48).
export const TOQUE_MINIMO = 48;

export const espaco = { p: 8, m: 16, g: 24 };

// Escala de espaçamento (múltiplos de 4) e raios usados em todo o aplicativo.
export const escalaEspaco = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };
export const raio = { pequeno: 8, medio: 12, grande: 16 };

// Sombras suaves para cartões e botões elevados (cor neutra, sem competir com o texto).
export const sombra = {
  cartao: { shadowColor: '#000000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
};
