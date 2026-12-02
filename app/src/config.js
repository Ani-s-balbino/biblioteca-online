// Contatos de suporte. Troque pelos números e e-mail reais da biblioteca.
export const contatos = {
  telefone: '08000000000',
  telefoneExibicao: '0800 000 0000',
  whatsapp: '5511900000000', // código do país + DDD + número, só números
  whatsappExibicao: '(11) 90000-0000',
  telefoneAcessibilidade: '08000000001',
  telefoneAcessibilidadeExibicao: '0800 000 0001',
  whatsappAcessibilidade: '5511900000001',
  email: 'suporte@bibliotecaonline.com.br',
  horarioChat: 'Atendimento das 8h às 20h',
};

// Serviços públicos usados no cadastro de endereço.
export const servicos = {
  cep: (cep) => `https://viacep.com.br/ws/${cep}/json/`,
  cidades: (uf) =>
    `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`,
};

// Dados de teste (para estudar e automatizar testes).
export const contaDeTeste = { email: 'teste@biblioteca.com', senha: '123456' };
// Entrar com este e-mail simula o servidor fora do ar.
export const emailServicoIndisponivel = 'indisponivel@teste.com';

// Dados da apresentação do aplicativo (tela Sobre). Preencha o autor para aparecer na tela.
export const apresentacao = {
  curso: 'Trabalho de conclusão do curso Técnico em Análise e Desenvolvimento de Sistemas',
  instituicao: 'IFSULDEMINAS (Instituto Federal do Sul de Minas Gerais)',
  autor: '',
  ano: 2026,
};
