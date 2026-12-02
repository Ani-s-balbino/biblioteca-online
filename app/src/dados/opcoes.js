export const generos = [
  'Romance', 'Ficção Científica', 'Mistério', 'Fantasia', 'Aventura',
  'Clássicos', 'Biografias', 'Horror', 'Poesia', 'História',
];

export const categoriasEspeciais = [
  { nome: 'LGBTQIA+', descricao: 'Livros com representação e temáticas LGBTQIA+' },
  { nome: 'Acessibilidade', descricao: 'Livros adaptados para audiobooks, braile e leitura fácil' },
];

export const diasDaSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

// Posições do seletor "Tempo de empréstimo" (de 1 semana a 3 meses).
export const temposEmprestimo = [
  { rotulo: '1 semana', dias: 7 },
  { rotulo: '2 semanas', dias: 14 },
  { rotulo: '3 semanas', dias: 21 },
  { rotulo: '1 mês', dias: 30 },
  { rotulo: '2 meses', dias: 60 },
  { rotulo: '3 meses', dias: 90 },
];

export const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
  'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

export const nomesEstados = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará',
  DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso',
  MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná',
  PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina',
  SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};

export const tiposAtendimento = [
  'Leitor de tela', 'Baixa visão', 'Deficiência auditiva', 'Deficiência motora',
  'Leitura fácil', 'Outro',
];
