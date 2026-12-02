import { altCapa, livros, nomesFormato, buscarLivro } from '../../src/dados/livros';
import { clubes } from '../../src/dados/clubes';
import {
  categoriasEspeciais, diasDaSemana, estados, generos, temposEmprestimo, tiposAtendimento,
} from '../../src/dados/opcoes';
import { termos } from '../../src/dados/termos';

const FORMATOS_VALIDOS = ['fisico', 'digital', 'audiobook', 'braile'];

describe('dados do protótipo (unidade)', () => {
  test('listas de opções batem com o desenho de tela', () => {
    expect(generos).toHaveLength(10);
    expect(generos).toEqual(expect.arrayContaining(['Romance', 'Ficção Científica', 'Mistério', 'História']));
    expect(categoriasEspeciais.map((c) => c.nome)).toEqual(['LGBTQIA+', 'Acessibilidade']);
    expect(diasDaSemana).toHaveLength(7);
    expect(diasDaSemana[0]).toBe('Domingo');
    expect(estados).toHaveLength(27);
    expect(tiposAtendimento).toContain('Leitor de tela');
  });

  test('tempo de empréstimo tem 6 posições, de 1 semana a 3 meses', () => {
    expect(temposEmprestimo.map((t) => t.rotulo)).toEqual([
      '1 semana', '2 semanas', '3 semanas', '1 mês', '2 meses', '3 meses',
    ]);
    const dias = temposEmprestimo.map((t) => t.dias);
    expect(dias).toEqual([...dias].sort((a, b) => a - b));
  });

  test('todo livro tem título, autor, cor, gêneros e formatos válidos', () => {
    expect(livros.length).toBeGreaterThan(0);
    livros.forEach((l) => {
      expect(l.titulo).toBeTruthy();
      expect(l.autor).toBeTruthy();
      expect(l.cor).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(l.generos.length).toBeGreaterThan(0);
      expect(l.formatos.length).toBeGreaterThan(0);
      l.formatos.forEach((f) => expect(FORMATOS_VALIDOS).toContain(f));
      expect(nomesFormato[l.formatos[0]]).toBeTruthy();
    });
  });

  test('ids de livros são únicos e buscáveis', () => {
    const ids = livros.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(buscarLivro('dom-casmurro').titulo).toBe('Dom Casmurro');
  });

  test('toda sinopse é texto (string não vazia), nunca imagem', () => {
    livros.forEach((l) => {
      expect(typeof l.sinopse).toBe('string');
      expect(l.sinopse.trim().length).toBeGreaterThan(40);
    });
  });

  test('toda capa tem texto alternativo com título e autor', () => {
    livros.forEach((l) => {
      const alt = altCapa(l);
      expect(alt).toContain(l.titulo);
      expect(alt).toContain(l.autor);
      expect(alt).not.toMatch(/undefined|null/);
    });
  });

  test('clubes têm agenda, membros e livro do mês existente', () => {
    expect(clubes.length).toBeGreaterThan(0);
    clubes.forEach((c) => {
      expect(c.agenda.length).toBeGreaterThan(0);
      expect(c.membros.length).toBeGreaterThan(0);
      expect(buscarLivro(c.livroDoMes)).toBeTruthy();
    });
  });

  test('termos têm títulos numerados e texto', () => {
    expect(termos.length).toBeGreaterThanOrEqual(5);
    termos.forEach((t) => {
      expect(t.titulo).toMatch(/^\d+\. /);
      expect(t.texto.length).toBeGreaterThan(20);
    });
  });
});
