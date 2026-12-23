import { describe, test, expect } from "@jest/globals";
import { cores, TOQUE_MINIMO } from "./tema";

function luminancia(hex) {
  const canais = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lineares = canais.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lineares[0] + 0.7152 * lineares[1] + 0.0722 * lineares[2];
}

function contraste(a, b) {
  const [clara, escura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}

describe("paleta acessível Ameixa e Cacau", () => {
  test("texto principal e secundário atendem ao WCAG AA no fundo", () => {
    expect(contraste(cores.textoPrincipal, cores.fundoClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.textoSecundario, cores.fundoClaro)).toBeGreaterThanOrEqual(4.5);
  });

  test("ações com texto branco têm contraste suficiente", () => {
    expect(contraste(cores.branco, cores.primario)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.branco, cores.verdeAcao)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.branco, cores.vermelhoErro)).toBeGreaterThanOrEqual(4.5);
  });

  test("estados suaves têm cores de texto próprias para não usar tons claros como texto", () => {
    expect(contraste(cores.rosaAntigo, cores.rosaClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.lavanda, cores.lavandaClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.dourado, cores.douradoClaro)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(cores.azulInformacao, cores.azulClaro)).toBeGreaterThanOrEqual(4.5);
  });

  test("alvos de toque mantêm pelo menos 48 dp", () => {
    expect(TOQUE_MINIMO).toBeGreaterThanOrEqual(48);
  });
});
