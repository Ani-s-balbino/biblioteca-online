// Cores do protótipo (WCAG 2.1) e medidas usadas em todo o aplicativo.
export const cores = {
  primario: '#6E4220', // nogueira: botões principais e destaques (8,5:1 com texto branco)
  secundario: '#6E4220', // links e botões secundários (7,5:1 sobre o fundo claro)
  verdeAcao: '#1B5E20', // confirmação e sucesso (7,9:1 com texto branco)
  vermelhoErro: '#B3261E', // alertas e erros (6,5:1 com texto branco)
  fundoClaro: '#F6F0E6', // papel quente: fundo das telas
  textoPrincipal: '#2B1D14', // títulos e parágrafos (14,4:1)
  textoSecundario: '#5E4B3D', // descrições e textos auxiliares (7,3:1)
  branco: '#FFFFFF',
  borda: '#7D6655', // contorno de campos: acima de 4,5:1 sobre branco (mínimo 3:1 da WCAG 1.4.11)
  bordaClara: '#7A6252', // contorno de controles como o interruptor desligado (acima de 4,5:1 sobre branco)
  linha: '#E6DCCB', // divisórias suaves
  primarioClaro: '#F0DFC4',
  verdeClaro: '#E8F5E9',
  vermelhoClaro: '#FDECEA',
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
