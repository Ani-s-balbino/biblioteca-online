import { AccessibilityInfo } from 'react-native';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import ErroServico from '../../src/app/erro-servico';
import Login from '../../src/app/login';
import { AppProvider } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => ({}),
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

const MENSAGEM = 'O sistema está temporariamente indisponível. Tente novamente mais tarde.';

async function comApp(ui) {
  await render(<AppProvider>{ui}</AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('serviço indisponível (integração)', () => {
  test('entrar com o e-mail de teste de indisponibilidade abre a tela de erro de serviço', async () => {
    await comApp(<Login />);
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'indisponivel@teste.com');
    await fireEvent.changeText(screen.getByLabelText('Senha'), 'qualquer');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    await waitFor(() => expect(mockRouter.push).toHaveBeenCalledWith('/erro-servico'), { timeout: 3000 });
  });

  test('a tela mostra a mensagem completa e o botão Tentar novamente', async () => {
    await comApp(<ErroServico />);
    expect(screen.getByTestId('erro_servico_mensagem').props.children).toBe(MENSAGEM);
    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeTruthy();
  });

  test('a mensagem é anunciada pelo leitor de tela ao abrir', async () => {
    const anuncio = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
    await comApp(<ErroServico />);
    await waitFor(() => expect(anuncio).toHaveBeenCalledWith(MENSAGEM), { timeout: 2000 });
    anuncio.mockRestore();
  });

  test('Tentar novamente volta para a tela anterior', async () => {
    await comApp(<ErroServico />);
    await fireEvent.press(screen.getByRole('button', { name: 'Tentar novamente' }));
    expect(mockRouter.back).toHaveBeenCalled();
  });
});
