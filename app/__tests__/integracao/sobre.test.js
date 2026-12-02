import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import Login from '../../src/app/login';
import Sobre from '../../src/app/sobre';
import { apresentacao } from '../../src/config';
import { AppProvider } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => ({}),
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

async function comApp(ui) {
  await render(<AppProvider>{ui}</AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('tela de apresentação (integração)', () => {
  test('mostra a capa com texto alternativo, o título e o curso', async () => {
    await comApp(<Sobre />);
    expect(screen.getByRole('image', {
      name: 'Capa do aplicativo: uma menina de cabelos cacheados lendo um livro em uma biblioteca',
    })).toBeTruthy();
    expect(screen.getByText('Biblioteca Online')).toBeTruthy();
    expect(screen.getByText(apresentacao.curso)).toBeTruthy();
    expect(screen.getByText(apresentacao.instituicao)).toBeTruthy();
    expect(screen.getByText('Autor: Anicler Santana Balbino')).toBeTruthy();
  });

  test('lista o que o aplicativo faz, em texto', async () => {
    await comApp(<Sobre />);
    expect(screen.getByText('• Funciona com TalkBack, com teclado e com aumento de fonte')).toBeTruthy();
  });

  test('Voltar fecha a tela', async () => {
    await comApp(<Sobre />);
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar' }));
    expect(mockRouter.back).toHaveBeenCalled();
  });
});

describe('link para a apresentação no login (integração)', () => {
  test('Sobre o aplicativo abre a tela de apresentação', async () => {
    await comApp(<Login />);
    await fireEvent.press(screen.getByRole('link', { name: 'Sobre o aplicativo' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/sobre');
  });
});
