// Cores do protótipo (WCAG 2.1) e medidas usadas em todo o aplicativo.
export const cores = {
  azulPrimario: '#1565C0', // botões principais e destaques
  azulSecundario: '#1459A8', // links e botões secundários: 6,4:1 sobre #F5F5F5 (o #1976D2 original ficava em 4,2:1)
  verdeAcao: '#1B5E20', // confirmação e sucesso
  vermelhoErro: '#D32F2F', // alertas e erros
  fundoClaro: '#F5F5F5', // fundo das telas
  textoPrincipal: '#212121', // títulos e parágrafos
  textoSecundario: '#616161', // descrições e textos auxiliares
  branco: '#FFFFFF',
  borda: '#757575', // contorno de campos: 4,6:1 sobre branco (mínimo 3:1 da WCAG 1.4.11; o #9E9E9E original ficava em 2,7:1)
  bordaClara: '#767676', // contorno de controles como o interruptor desligado (4,5:1 sobre branco; o #BDBDBD original ficava em 1,9:1)
  azulClaro: '#E3F2FD',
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
