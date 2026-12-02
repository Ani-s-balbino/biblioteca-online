import {
  emailValido, formatarCep, formatarData, formatarNota, iniciais, plural, somarDias, somenteNumeros,
} from '../../src/util/formatos';

describe('formatos (unidade)', () => {
  test('emailValido aceita e recusa endereços comuns', () => {
    expect(emailValido('nome@email.com')).toBe(true);
    expect(emailValido('  teste@biblioteca.com ')).toBe(true);
    expect(emailValido('sem-arroba.com')).toBe(false);
    expect(emailValido('nome@semponto')).toBe(false);
    expect(emailValido('')).toBe(false);
  });

  test('formatarCep coloca o traço depois do quinto número e corta em 8', () => {
    expect(formatarCep('01310100')).toBe('01310-100');
    expect(formatarCep('0131')).toBe('0131');
    expect(formatarCep('01310-100999')).toBe('01310-100');
  });

  test('somenteNumeros remove tudo que não é número', () => {
    expect(somenteNumeros('01310-100')).toBe('01310100');
    expect(somenteNumeros(undefined)).toBe('');
  });

  test('iniciais usam primeira e última palavra', () => {
    expect(iniciais('Maria da Silva')).toBe('MS');
    expect(iniciais('Ana')).toBe('A');
    expect(iniciais('')).toBe('?');
  });

  test('plural escolhe singular só para 1', () => {
    expect(plural(1, 'resultado', 'resultados')).toBe('1 resultado');
    expect(plural(0, 'resultado', 'resultados')).toBe('0 resultados');
    expect(plural(3, 'resultado', 'resultados')).toBe('3 resultados');
  });

  test('formatarNota usa vírgula decimal', () => {
    expect(formatarNota(4.6)).toBe('4,6');
    expect(formatarNota(4)).toBe('4,0');
  });

  test('somarDias e formatarData produzem dd/mm/aaaa', () => {
    const base = new Date(2026, 11, 1); // 1º de dezembro de 2026
    expect(formatarData(somarDias(base, 14))).toBe('15/12/2026');
    expect(formatarData(somarDias(base, 30))).toBe('31/12/2026');
  });
});
