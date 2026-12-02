import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useEffect } from 'react';

import CadastroConfirmacao from '../../src/app/cadastro/confirmacao';
import CadastroDados from '../../src/app/cadastro/dados';
import CadastroEndereco from '../../src/app/cadastro/endereco';
import CadastroGeneros from '../../src/app/cadastro/generos';
import CadastroRecebimento from '../../src/app/cadastro/recebimento';
import CadastroRegras from '../../src/app/cadastro/regras';
import Termos from '../../src/app/termos';
import { AppProvider, useApp } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };
let mockParams = {};

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

// Renderiza a etapa dentro do aplicativo e espera os dados salvos carregarem.
async function comApp(ui) {
  await render(<AppProvider>{ui}</AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
}

// Preenche o rascunho do cadastro, como se as etapas anteriores já tivessem sido feitas.
function Rascunho({ children }) {
  const { atualizarRascunho } = useApp();
  useEffect(() => {
    atualizarRascunho({
      nome: 'Maria da Silva',
      email: 'maria@email.com',
      senha: '123456',
      endereco: { cep: '01310-100', rua: 'Avenida Paulista', numero: '1000', complemento: '', estado: 'SP', cidade: 'São Paulo' },
      generos: ['Romance'],
      especiais: [],
      recebimento: { fisicos: true, apenasDigitais: false, braile: false, dia: 'Sábado', tempoIndice: 1 },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return children;
}

function respostaJson(dados) {
  return Promise.resolve({ json: () => Promise.resolve(dados) });
}

beforeEach(() => {
  jest.clearAllMocks();
  mockParams = {};
  global.fetch = jest.fn();
});

describe('cadastro, etapa 1: dados pessoais (integração)', () => {
  test('nome sem sobrenome, e-mail inválido e senha curta mostram erro e não avançam', async () => {
    await comApp(<CadastroDados />);
    await fireEvent.changeText(screen.getByLabelText('Nome completo'), 'Maria');
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'maria@');
    await fireEvent.changeText(screen.getByLabelText('Senha'), '123');
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Digite seu nome completo, com nome e sobrenome.')).toBeTruthy();
    expect(screen.getByText('Digite um e-mail válido, por exemplo nome@email.com.')).toBeTruthy();
    expect(screen.getByText('A senha precisa ter pelo menos 6 caracteres.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });

  test('e-mail que já tem conta mostra o aviso de Entrar', async () => {
    await comApp(<CadastroDados />);
    await fireEvent.changeText(screen.getByLabelText('Nome completo'), 'Maria da Silva');
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'teste@biblioteca.com');
    await fireEvent.changeText(screen.getByLabelText('Senha'), '123456');
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Este e-mail já tem cadastro. Volte e use Entrar.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });

  test('dados válidos seguem para o endereço', async () => {
    await comApp(<CadastroDados />);
    await fireEvent.changeText(screen.getByLabelText('Nome completo'), 'Maria da Silva');
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'maria@email.com');
    await fireEvent.changeText(screen.getByLabelText('Senha'), '123456');
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/endereco');
  });
});

describe('cadastro, etapa 2: endereço (integração)', () => {
  test('CEP com 8 números preenche rua, estado e cidade pelo ViaCEP', async () => {
    global.fetch.mockImplementation((url) =>
      respostaJson(url.includes('viacep')
        ? { logradouro: 'Avenida Paulista', localidade: 'São Paulo', uf: 'SP' }
        : [{ nome: 'São Paulo' }]));
    await comApp(<CadastroEndereco />);
    await fireEvent.changeText(screen.getByLabelText('CEP'), '01310100');
    await waitFor(() => expect(screen.getByLabelText('Rua').props.value).toBe('Avenida Paulista'));
    expect(global.fetch.mock.calls[0][0]).toContain('viacep.com.br/ws/01310100/json/');
    expect(screen.getByText(/Endereço encontrado: Avenida Paulista, São Paulo – SP/)).toBeTruthy();
  });

  test('CEP que não existe pede para preencher manualmente', async () => {
    global.fetch.mockImplementation(() => respostaJson({ erro: true }));
    await comApp(<CadastroEndereco />);
    await fireEvent.changeText(screen.getByLabelText('CEP'), '99999999');
    await waitFor(() => expect(screen.getByText('CEP não encontrado. Preencha o endereço manualmente.')).toBeTruthy());
  });

  test('falha de rede na busca do CEP avisa e não trava o cadastro', async () => {
    global.fetch.mockImplementation(() => Promise.reject(new Error('sem rede')));
    await comApp(<CadastroEndereco />);
    await fireEvent.changeText(screen.getByLabelText('CEP'), '01310100');
    await waitFor(() => expect(screen.getByText('Não foi possível buscar o CEP agora. Preencha o endereço manualmente.')).toBeTruthy());
  });

  test('Próximo com campos vazios mostra os erros e não avança', async () => {
    await comApp(<CadastroEndereco />);
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Digite um CEP com 8 números.')).toBeTruthy();
    expect(screen.getByText('Digite o nome da rua.')).toBeTruthy();
    expect(screen.getByText('Digite o número. Se não houver, escreva S/N.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });
});

describe('cadastro, etapa 3: gêneros (integração)', () => {
  test('sem nenhum gênero, mostra o erro e não avança', async () => {
    await comApp(<CadastroGeneros />);
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Escolha pelo menos um gênero para receber recomendações.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });

  test('marcar um gênero libera o próximo passo', async () => {
    await comApp(<CadastroGeneros />);
    await fireEvent.press(screen.getByTestId('cadastro_genero_romance'));
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/recebimento');
  });
});

describe('cadastro, etapa 4: recebimento (integração)', () => {
  test('marcar "apenas digitais" desmarca "físicos" e esconde o dia de recebimento', async () => {
    await comApp(<CadastroRecebimento />);
    await fireEvent.press(screen.getByTestId('cadastro_fisicos'));
    expect(screen.getByRole('checkbox', { name: 'Quero receber livros físicos' })).toBeChecked();
    expect(screen.getByTestId('cadastro_dia')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('cadastro_apenas_digitais'));
    expect(screen.getByRole('checkbox', { name: 'Quero receber livros físicos' })).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Prefiro apenas livros digitais' })).toBeChecked();
    expect(screen.queryByTestId('cadastro_dia')).toBeNull();
  });

  test('sem escolher o tipo de recebimento, mostra o erro', async () => {
    await comApp(<CadastroRecebimento />);
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Escolha se quer receber livros físicos ou apenas digitais.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });

  test('escolher livros físicos avança para as regras', async () => {
    await comApp(<CadastroRecebimento />);
    await fireEvent.press(screen.getByTestId('cadastro_fisicos'));
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/regras');
  });
});

describe('cadastro, etapa 5: regras (integração)', () => {
  test('Próximo abre os Termos dentro do cadastro', async () => {
    await comApp(<CadastroRegras />);
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/termos?origem=cadastro');
  });
});

describe('Termos e Políticas (integração)', () => {
  test('aceitar sem marcar a caixa mostra o aviso e não avança', async () => {
    mockParams = { origem: 'cadastro' };
    await comApp(<Termos />);
    await fireEvent.press(screen.getByRole('button', { name: 'Aceitar e continuar' }));
    expect(screen.getByText('Marque a caixa "Li e aceito os Termos e Políticas" para continuar.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });

  test('marcar a caixa e aceitar segue para a confirmação', async () => {
    mockParams = { origem: 'cadastro' };
    await comApp(<Termos />);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Li e aceito os Termos e Políticas' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Aceitar e continuar' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/confirmacao');
  });

  test('aumentar a fonte até o limite desativa o botão', async () => {
    mockParams = { origem: 'cadastro' };
    await comApp(<Termos />);
    for (let k = 0; k < 6; k += 1) await fireEvent.press(screen.getByRole('button', { name: 'Aumentar fonte' }));
    expect(screen.getByRole('button', { name: 'Aumentar fonte' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Diminuir fonte' })).not.toBeDisabled();
  });

  test('aberta pelo Perfil, mostra Voltar em vez de aceitar', async () => {
    mockParams = {};
    await comApp(<Termos />);
    expect(screen.queryByRole('button', { name: 'Aceitar e continuar' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar' }));
    expect(mockRouter.back).toHaveBeenCalled();
  });
});

describe('cadastro, etapa 6: confirmação (integração)', () => {
  test('mostra o resumo preenchido e o botão Editar leva à etapa certa', async () => {
    await comApp(<Rascunho><CadastroConfirmacao /></Rascunho>);
    expect(screen.getByLabelText('Nome: Maria da Silva')).toBeTruthy();
    expect(screen.getByLabelText('E-mail: maria@email.com')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Editar Nome' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/dados?editando=1');
  });

  test('Confirmar cadastro cria a conta e abre o sucesso', async () => {
    await comApp(<Rascunho><CadastroConfirmacao /></Rascunho>);
    await fireEvent.press(screen.getByRole('button', { name: 'Confirmar cadastro' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/cadastro/sucesso');
  });
});
