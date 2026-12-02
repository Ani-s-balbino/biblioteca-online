// Acervo de exemplo. As sinopses são resumos curtos escritos para o protótipo.
// formatos: fisico, digital, audiobook, braile
export const livros = [
  {
    id: 'dom-casmurro', titulo: 'Dom Casmurro', autor: 'Machado de Assis', cor: '#5D4037',
    generos: ['Romance', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 3, novidade: false, emprestimos: 412, nota: 4.6, avaliacoes: 128,
    sinopse: 'Já idoso, Bento Santiago, o Dom Casmurro, relembra a infância, o seminário e o casamento com Capitu. Ao contar a própria história, ele tenta convencer o leitor de que foi traído, mas deixa no ar se o ciúme não falou mais alto que os fatos.',
  },
  {
    id: 'memorias-postumas', titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', cor: '#283593',
    generos: ['Romance', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 2, novidade: false, emprestimos: 356, nota: 4.5, avaliacoes: 97,
    sinopse: 'Um narrador que já morreu decide escrever suas memórias. Com ironia e capítulos curtos, Brás Cubas repassa amores, vaidades e fracassos, e faz um retrato bem-humorado da elite do Rio de Janeiro no século XIX.',
  },
  {
    id: 'o-alienista', titulo: 'O Alienista', autor: 'Machado de Assis', cor: '#00695C',
    generos: ['Clássicos', 'Mistério'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 4, novidade: true, emprestimos: 298, nota: 4.4, avaliacoes: 85,
    sinopse: 'O médico Simão Bacamarte abre um hospício na vila de Itaguaí e começa a internar quem considera louco. A lista cresce tanto que a cidade inteira passa a se perguntar onde termina a razão e começa a loucura.',
  },
  {
    id: 'iracema', titulo: 'Iracema', autor: 'José de Alencar', cor: '#2E7D32',
    generos: ['Romance', 'Clássicos', 'História'], formatos: ['fisico', 'digital', 'braile'],
    exemplares: 2, novidade: true, emprestimos: 201, nota: 4.1, avaliacoes: 64,
    sinopse: 'Na costa do Ceará, a indígena Iracema se apaixona pelo português Martim. O romance entre os dois, contado em prosa poética, é também uma lenda sobre a origem do povo brasileiro.',
  },
  {
    id: 'o-cortico', titulo: 'O Cortiço', autor: 'Aluísio Azevedo', cor: '#6A1B9A',
    generos: ['Romance', 'Clássicos'], formatos: ['fisico', 'digital'],
    exemplares: 1, novidade: true, emprestimos: 240, nota: 4.3, avaliacoes: 70,
    sinopse: 'João Romão enriquece explorando os moradores de um cortiço no Rio de Janeiro. O livro acompanha a vida coletiva desse lugar, com suas brigas, festas e paixões, e mostra como o ambiente molda as pessoas.',
  },
  {
    id: 'senhora', titulo: 'Senhora', autor: 'José de Alencar', cor: '#AD1457',
    generos: ['Romance', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 2, novidade: true, emprestimos: 188, nota: 4.2, avaliacoes: 51,
    sinopse: 'Depois de receber uma herança, Aurélia compra o casamento com Fernando, o homem que a trocou por um dote maior. A partir daí, os dois travam um duelo de orgulho dentro de casa.',
  },
  {
    id: 'a-moreninha', titulo: 'A Moreninha', autor: 'Joaquim Manuel de Macedo', cor: '#C62828',
    generos: ['Romance', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 3, novidade: false, emprestimos: 264, nota: 4.0, avaliacoes: 58,
    sinopse: 'O estudante Augusto aposta que não vai se apaixonar durante um fim de semana numa ilha. Lá ele conhece Carolina, a moreninha, e uma antiga promessa de infância volta à tona.',
  },
  {
    id: 'policarpo', titulo: 'Triste Fim de Policarpo Quaresma', autor: 'Lima Barreto', cor: '#37474F',
    generos: ['Romance', 'Clássicos', 'História'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 2, novidade: false, emprestimos: 177, nota: 4.4, avaliacoes: 49,
    sinopse: 'O major Policarpo Quaresma ama tanto o Brasil que propõe o tupi como língua oficial, tenta tornar produtiva uma terra cansada e se envolve na política. Cada sonho termina em desilusão.',
  },
  {
    id: 'o-guarani', titulo: 'O Guarani', autor: 'José de Alencar', cor: '#558B2F',
    generos: ['Aventura', 'Romance', 'Clássicos'], formatos: ['fisico', 'digital'],
    exemplares: 2, novidade: false, emprestimos: 150, nota: 3.9, avaliacoes: 40,
    sinopse: 'No interior do Rio de Janeiro do século XVII, o indígena Peri protege Ceci, filha de um fidalgo português, de ataques e traições. Uma aventura com cenas de ação e um final inesquecível.',
  },
  {
    id: 'noite-na-taverna', titulo: 'Noite na Taverna', autor: 'Álvares de Azevedo', cor: '#212121',
    generos: ['Horror', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 1, novidade: true, emprestimos: 132, nota: 4.1, avaliacoes: 37,
    sinopse: 'Numa noite de tempestade, jovens reunidos numa taverna contam histórias sombrias de amor, crime e morte. Cada relato é mais macabro que o anterior.',
  },
  {
    id: 'lira-dos-vinte-anos', titulo: 'Lira dos Vinte Anos', autor: 'Álvares de Azevedo', cor: '#4527A0',
    generos: ['Poesia', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 2, novidade: false, emprestimos: 98, nota: 4.0, avaliacoes: 22,
    sinopse: 'Poemas de um jovem que oscila entre a melancolia e o humor. O livro alterna versos sobre amor idealizado e morte com poemas irônicos sobre a vida de estudante.',
  },
  {
    id: 'o-bom-crioulo', titulo: 'Bom-Crioulo', autor: 'Adolfo Caminha', cor: '#00838F',
    generos: ['Romance', 'Clássicos', 'LGBTQIA+'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 2, novidade: true, emprestimos: 87, nota: 4.2, avaliacoes: 30,
    sinopse: 'Amaro, um marinheiro negro que fugiu da escravidão, se apaixona pelo grumete Aleixo. Publicado em 1895, é um dos primeiros romances brasileiros a tratar de uma relação entre dois homens.',
  },
  {
    id: 'viagem-ao-centro', titulo: 'Viagem ao Centro da Terra', autor: 'Júlio Verne', cor: '#E65100',
    generos: ['Ficção Científica', 'Aventura'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 3, novidade: false, emprestimos: 221, nota: 4.5, avaliacoes: 76,
    sinopse: 'O professor Lidenbrock decifra um manuscrito antigo e parte, com o sobrinho e um guia islandês, para descer pela cratera de um vulcão até o interior do planeta.',
  },
  {
    id: 'o-cao-dos-baskerville', titulo: 'O Cão dos Baskerville', autor: 'Arthur Conan Doyle', cor: '#3E2723',
    generos: ['Mistério', 'Aventura'], formatos: ['fisico', 'digital', 'audiobook'],
    exemplares: 2, novidade: false, emprestimos: 245, nota: 4.6, avaliacoes: 90,
    sinopse: 'Sherlock Holmes e o doutor Watson investigam a morte de Sir Charles Baskerville, ligada à lenda de um cão sobrenatural que assombra a família há gerações.',
  },
  {
    id: 'alice', titulo: 'Alice no País das Maravilhas', autor: 'Lewis Carroll', cor: '#0277BD',
    generos: ['Fantasia', 'Aventura', 'Clássicos'], formatos: ['fisico', 'digital', 'audiobook', 'braile'],
    exemplares: 3, novidade: true, emprestimos: 199, nota: 4.3, avaliacoes: 66,
    sinopse: 'Alice segue um coelho apressado, cai numa toca e chega a um mundo onde gatos sorriem, chapeleiros dão festas sem fim e uma rainha manda cortar cabeças.',
  },
];

export const nomesFormato = {
  fisico: 'Físico',
  digital: 'Digital',
  audiobook: 'Audiobook',
  braile: 'Braile',
};

export function buscarLivro(id) {
  return livros.find((l) => l.id === id);
}

// Texto alternativo (alt) de cada capa: título, autor e gêneros.
export function altCapa(livro) {
  return `Capa do livro ${livro.titulo}, de ${livro.autor}. Gêneros: ${livro.generos.join(', ')}.`;
}

// Resenhas iniciais (fictícias), para a seção não começar vazia.
export const resenhasIniciais = {
  'dom-casmurro': [
    { id: 'r1', autor: 'Ana P.', nota: 5, texto: 'Releio sempre e descubro algo novo. Capitu continua um mistério.' },
    { id: 'r2', autor: 'Carlos M.', nota: 4, texto: 'O audiobook é ótimo para quem prefere ouvir.' },
  ],
  'o-alienista': [{ id: 'r3', autor: 'Júlia R.', nota: 5, texto: 'Curto, engraçado e muito atual.' }],
  'viagem-ao-centro': [{ id: 'r4', autor: 'Pedro L.', nota: 4, texto: 'Aventura do começo ao fim.' }],
};
