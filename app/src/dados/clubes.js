export const clubes = [
  {
    id: 'classicos', nome: 'Clube dos Clássicos', cor: '#1565C0',
    descricao: 'Literatura brasileira do século XIX, um livro por mês.',
    livroDoMes: 'dom-casmurro',
    agenda: [
      { id: 'a1', data: 'Sábado, 29/11, às 15h', texto: 'Encontro on-line: Dom Casmurro, capítulos 1 a 30' },
      { id: 'a2', data: 'Sábado, 13/12, às 15h', texto: 'Leitura: capítulos 31 a 70' },
      { id: 'a3', data: 'Sábado, 27/12, às 15h', texto: 'Debate final: Capitu traiu ou não?' },
    ],
    membros: ['Rita', 'Paulo', 'Helena'],
    mensagens: [
      { id: 'm1', autor: 'Rita', texto: 'Alguém já chegou no capítulo do agregado?' },
      { id: 'm2', autor: 'Paulo', texto: 'José Dias é um ótimo personagem!' },
    ],
  },
  {
    id: 'misterio', nome: 'Mistério à Meia-Noite', cor: '#4527A0',
    descricao: 'Romances policiais e suspense para ler de luz apagada.',
    livroDoMes: 'o-cao-dos-baskerville',
    agenda: [
      { id: 'a1', data: 'Quarta, 03/12, às 20h', texto: 'O Cão dos Baskerville: primeira metade' },
      { id: 'a2', data: 'Quarta, 17/12, às 20h', texto: 'Quem é o culpado? Teorias da turma' },
    ],
    membros: ['Marcos', 'Lia'],
    mensagens: [{ id: 'm1', autor: 'Lia', texto: 'A cena do pântano me deu arrepios.' }],
  },
  {
    id: 'acessivel', nome: 'Leitura Acessível', cor: '#1B5E20',
    descricao: 'Audiobooks, livros em braile e leitura fácil, com encontros acessíveis.',
    livroDoMes: 'o-alienista',
    agenda: [
      { id: 'a1', data: 'Terça, 02/12, às 19h', texto: 'Roda de conversa por áudio: O Alienista' },
      { id: 'a2', data: 'Terça, 16/12, às 19h', texto: 'Indicações de audiobooks para as férias' },
    ],
    membros: ['Joana', 'Rafael'],
    mensagens: [{ id: 'm1', autor: 'Joana', texto: 'O audiobook de O Alienista tem uma narração excelente.' }],
  },
  {
    id: 'diversidade', nome: 'Diversidade em Páginas', cor: '#AD1457',
    descricao: 'Livros com representação e temáticas LGBTQIA+.',
    livroDoMes: 'o-bom-crioulo',
    agenda: [{ id: 'a1', data: 'Sexta, 05/12, às 19h', texto: 'Bom-Crioulo e a literatura do século XIX' }],
    membros: ['Bruno', 'Camila'],
    mensagens: [{ id: 'm1', autor: 'Camila', texto: 'Bem-vindos! Quem já começou o livro do mês?' }],
  },
];

export function buscarClube(id) {
  return clubes.find((c) => c.id === id);
}

export const respostasAutomaticas = [
  'Boa observação!',
  'Também pensei nisso quando li.',
  'Vou anotar para falarmos no próximo encontro.',
  'Concordo com você.',
  'Interessante, não tinha reparado nisso.',
];
