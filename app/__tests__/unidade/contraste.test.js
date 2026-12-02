import { cores } from '../../src/tema';

// Razão de contraste WCAG 2.x entre duas cores hexadecimais.
function luminancia(hex) {
  const canais = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = canais.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const x = luminancia(a.replace('#', ''));
  const y = luminancia(b.replace('#', ''));
  const [claro, escuro] = x > y ? [x, y] : [y, x];
  return (claro + 0.05) / (escuro + 0.05);
}

describe('contraste das cores (unidade, WCAG 2.2 AA)', () => {
  test.each([
    ['texto branco sobre azul primário', cores.branco, cores.azulPrimario, 4.5],
    ['texto branco sobre verde de ação', cores.branco, cores.verdeAcao, 4.5],
    ['texto branco sobre vermelho de erro', cores.branco, cores.vermelhoErro, 4.5],
    ['link azul secundário sobre cartão branco', cores.azulSecundario, cores.branco, 4.5],
    ['link azul secundário sobre fundo da tela', cores.azulSecundario, cores.fundoClaro, 4.5],
    ['erro vermelho sobre fundo da tela', cores.vermelhoErro, cores.fundoClaro, 4.5],
    ['texto principal sobre fundo da tela', cores.textoPrincipal, cores.fundoClaro, 4.5],
    ['texto secundário sobre fundo da tela', cores.textoSecundario, cores.fundoClaro, 4.5],
    ['borda de campo sobre branco (controle)', cores.borda, cores.branco, 3],
    ['borda de controle desligado sobre branco', cores.bordaClara, cores.branco, 3],
  ])('%s', (_nome, frente, fundo, minimo) => {
    expect(contraste(frente, fundo)).toBeGreaterThanOrEqual(minimo);
  });
});
