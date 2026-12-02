import { render, screen, waitFor } from '@testing-library/react-native';

import LayoutAbas from '../../src/app/(tabs)/_layout';
import { AppProvider } from '../../src/estado/AppContext';

// Substitui o Redirect e as abas por textos simples, para testar só a regra de acesso.
jest.mock('expo-router', () => {
  const React = require('react');
  const { Text } = require('react-native');
  const Tabs = () => null;
  Tabs.Screen = function TelaAba() { return null; };
  return {
    Redirect: function Redirecionar({ href }) { return React.createElement(Text, { testID: 'redirecionar' }, href); },
    Tabs,
    useRouter: () => ({ replace: jest.fn() }),
  };
});

describe('proteção das abas (integração)', () => {
  test('sem conta entrada, as abas redirecionam para o login', async () => {
    render(<AppProvider><LayoutAbas /></AppProvider>);
    await waitFor(() => expect(screen.getByTestId('redirecionar')).toBeTruthy());
    expect(screen.getByTestId('redirecionar').props.children).toBe('/login');
  });
});
