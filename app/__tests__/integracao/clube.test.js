import { Alert } from 'react-native';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useEffect } from 'react';

import ClubeSelecionado from '../../src/app/clube-detalhe/[id]';
import Clubes from '../../src/app/(tabs)/clube';
import { AppProvider, useApp } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };
let mockParams = {};

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

// Participar de clube exige conta entrada: entra com a conta de teste antes de mostrar a tela.
function ComSessao({ children }) {
  const { entrar } = useApp();
  useEffect(() => {
    entrar('teste@biblioteca.com', '123456');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return children;
}

async function comApp(ui) {
  await render(<AppProvider><ComSessao>{ui}</ComSessao></AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
}

// Entra no clube, se ainda não participa, e espera o chat aparecer.
async function entrarSeNecessario() {
  if (screen.queryByTestId('clube_participar')) {
    await fireEvent.press(screen.getByTestId('clube_participar'));
  }
  await waitFor(() => expect(screen.getByTestId('clube_chat_campo')).toBeTruthy(), { timeout: 3000 });
}

beforeEach(() => {
  jest.clearAllMocks();
  mockParams = { id: 'classicos' };
});

describe('clubes: lista (integração)', () => {
  test('mostra os quatro clubes com botão Participar', async () => {
    await comApp(<Clubes />);
    expect(screen.getByText('Clube dos Clássicos')).toBeTruthy();
    expect(screen.getByText('Mistério à Meia-Noite')).toBeTruthy();
    expect(screen.getByText('Leitura Acessível')).toBeTruthy();
    expect(screen.getByText('Diversidade em Páginas')).toBeTruthy();
  });

  test('Participar entra no clube e abre a tela do clube', async () => {
    await comApp(<Clubes />);
    await fireEvent.press(screen.getByTestId('clube_acessivel_participar'));
    expect(mockRouter.push).toHaveBeenCalledWith('/clube-detalhe/acessivel');
  });
});

describe('clube selecionado: agenda e chat (integração)', () => {
  test('mostra a agenda e o livro do mês', async () => {
    await comApp(<ClubeSelecionado />);
    expect(screen.getByText('Agenda de encontros e leituras')).toBeTruthy();
    expect(screen.getByLabelText('Sábado, 29/11, às 15h. Encontro on-line: Dom Casmurro, capítulos 1 a 30')).toBeTruthy();
    expect(screen.getByTestId('clube_livro_do_mes')).toBeTruthy();
  });

  test('quem não participa vê o convite e não vê o chat', async () => {
    mockParams = { id: 'diversidade' };
    await comApp(<ClubeSelecionado />);
    expect(screen.getByText('Participe do clube para ler e enviar mensagens no chat.')).toBeTruthy();
    expect(screen.queryByTestId('clube_chat_campo')).toBeNull();
  });

  test('Participar libera o chat', async () => {
    mockParams = { id: 'diversidade' };
    await comApp(<ClubeSelecionado />);
    // Espera a entrada simulada na conta (cerca de 600 ms) terminar antes de participar.
    await new Promise((r) => setTimeout(r, 800));
    await fireEvent.press(screen.getByTestId('clube_participar'));
    await waitFor(() => expect(screen.getByTestId('clube_chat_campo')).toBeTruthy());
  });

  test('enviar mensagem vazia mostra o erro e não envia', async () => {
    await comApp(<ClubeSelecionado />);
    await entrarSeNecessario();
    await fireEvent.press(screen.getByTestId('clube_chat_enviar'));
    expect(screen.getByText('Escreva uma mensagem antes de enviar.')).toBeTruthy();
  });

  test('mensagem enviada aparece no chat como "Você: texto"', async () => {
    await comApp(<ClubeSelecionado />);
    await entrarSeNecessario();
    await fireEvent.changeText(screen.getByTestId('clube_chat_campo'), 'Olá a todos');
    await fireEvent.press(screen.getByTestId('clube_chat_enviar'));
    expect(screen.getByLabelText('Você: Olá a todos')).toBeTruthy();
  });

  test('Sair do clube pede confirmação e, ao confirmar, volta', async () => {
    const alerta = jest.spyOn(Alert, 'alert').mockImplementation((titulo, mensagem, botoes) => {
      botoes.find((b) => b.text === 'Sair').onPress();
    });
    await comApp(<ClubeSelecionado />);
    await entrarSeNecessario();
    await fireEvent.press(screen.getByTestId('clube_sair'));
    expect(alerta).toHaveBeenCalledWith('Sair do clube', expect.stringContaining('Clube dos Clássicos'), expect.any(Array));
    expect(mockRouter.back).toHaveBeenCalled();
    alerta.mockRestore();
  });
});
