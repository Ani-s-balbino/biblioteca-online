import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import Login from '../../src/app/login';
import Recebimento from '../../src/app/cadastro/recebimento';
import Emprestimo from '../../src/app/emprestimo/[id]';
import { AppProvider, ehFisico } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };
let mockParams = {};

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

// Renderiza a tela dentro do aplicativo e espera os dados salvos carregarem (a tela só aparece depois disso).
async function comApp(ui) {
  const tela = await render(<AppProvider>{ui}</AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
  return tela;
}

beforeEach(() => {
  jest.clearAllMocks();
  mockParams = {};
});

describe('fluxo de login (integração)', () => {
  test('dados corretos da conta de teste levam para a Home', async () => {
    await comApp(<Login />);
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'teste@biblioteca.com');
    await fireEvent.changeText(screen.getByLabelText('Senha'), '123456');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'), { timeout: 3000 });
  });

  test('senha errada abre a tela de erro de credenciais', async () => {
    await comApp(<Login />);
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'teste@biblioteca.com');
    await fireEvent.changeText(screen.getByLabelText('Senha'), 'errada');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    await waitFor(() => expect(mockRouter.push).toHaveBeenCalledWith('/erro-credenciais'), { timeout: 3000 });
  });

  test('campos vazios mostram erro junto ao campo, lido com o rótulo', async () => {
    await comApp(<Login />);
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByText('Digite seu e-mail.')).toBeTruthy();
    expect(screen.getByLabelText(/E-mail\. Erro: Digite seu e-mail\./)).toBeTruthy();
  });

  test('"Esqueci minha senha" sem e-mail válido não usa referência espacial', async () => {
    await comApp(<Login />);
    await fireEvent.press(screen.getByRole('link', { name: 'Esqueci minha senha' }));
    const msg = screen.getByText('Digite seu e-mail no campo E-mail para recuperar a senha.');
    expect(msg).toBeTruthy();
    expect(msg.props.children).not.toMatch(/acima|abaixo|ao lado/);
  });
});

describe('preferências de recebimento (integração)', () => {
  test('livros físicos e apenas digitais se excluem', async () => {
    await comApp(<Recebimento />);
    const fisicos = () => screen.getByRole('checkbox', { name: 'Quero receber livros físicos' });
    const digitais = () => screen.getByRole('checkbox', { name: 'Prefiro apenas livros digitais' });

    await fireEvent.press(fisicos());
    expect(fisicos()).toBeChecked();
    expect(digitais()).not.toBeChecked();

    await fireEvent.press(digitais());
    expect(digitais()).toBeChecked();
    expect(fisicos()).not.toBeChecked();
  });

  test('com apenas digitais, o seletor de dia some', async () => {
    await comApp(<Recebimento />);
    expect(screen.getByRole('combobox', { name: /Melhor dia para recebimento/ })).toBeTruthy();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Prefiro apenas livros digitais' }));
    expect(screen.queryByRole('combobox', { name: /Melhor dia para recebimento/ })).toBeNull();
  });

  test('sem escolher nenhuma opção, o aviso aparece', async () => {
    await comApp(<Recebimento />);
    await fireEvent.press(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Escolha se quer receber livros físicos ou apenas digitais.')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });
});

describe('empréstimo (integração)', () => {
  test('a confirmação aparece na própria tela de empréstimo, sem trocar de rota', async () => {
    mockParams = { id: 'dom-casmurro' };
    await comApp(<Emprestimo />);
    await fireEvent.press(screen.getByRole('button', { name: 'Confirmar empréstimo' }));
    expect(screen.getByText('Empréstimo confirmado!')).toBeTruthy();
    expect(mockRouter.push).not.toHaveBeenCalled();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  test('braile conta como formato físico (usa o estoque físico)', () => {
    expect(ehFisico('braile')).toBe(true);
    expect(ehFisico('fisico')).toBe(true);
    expect(ehFisico('digital')).toBe(false);
    expect(ehFisico('audiobook')).toBe(false);
  });
});
