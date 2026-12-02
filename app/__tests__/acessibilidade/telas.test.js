import fs from 'fs';
import path from 'path';

import { render, screen, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';

import Login from '../../src/app/login';
import Suporte from '../../src/app/suporte';
import DetalhesLivro from '../../src/app/livro/[id]';
import Home from '../../src/app/(tabs)/home';
import DadosPessoais from '../../src/app/cadastro/dados';
import Recebimento from '../../src/app/cadastro/recebimento';
import Cabecalho from '../../src/components/Cabecalho';
import { CapaLivro, CartaoLivro } from '../../src/components/Livro';
import { altCapa, livros } from '../../src/dados/livros';
import { AppProvider } from '../../src/estado/AppContext';

const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), navigate: jest.fn(), dismissAll: jest.fn() };
let mockParams = {};

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useIsFocused: () => true,
  Stack: { Screen: () => null },
}));

const METRICAS = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } };

// Renderiza dentro do aplicativo e espera os dados salvos carregarem.
async function comApp(ui) {
  const tela = await render(<AppProvider>{ui}</AppProvider>);
  await waitFor(() => expect(screen.toJSON()).not.toBeNull());
  return tela;
}

// Todo botão precisa ter nome que o leitor de tela consegue anunciar.
function botoesSemNome() {
  return screen.queryAllByRole('button').filter((b) => !(b.props.accessibilityLabel || '').trim());
}

beforeEach(() => {
  mockParams = {};
  jest.clearAllMocks();
});

describe('nomes e papéis para leitor de tela (acessibilidade)', () => {
  test('login: campos, botões e link têm nome e papel corretos', async () => {
    await comApp(<Login />);
    // O título da tela (cabeçalho) vem da barra do app. O logotipo é só uma imagem com nome, para não repetir o título.
    expect(screen.getByRole('image', { name: 'Logotipo Biblioteca Online, com a capa do aplicativo' })).toBeTruthy();
    expect(screen.getByLabelText('E-mail')).toBeTruthy();
    expect(screen.getByLabelText('Senha')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Criar conta' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Esqueci minha senha' })).toBeTruthy();
    expect(botoesSemNome()).toHaveLength(0);
  });

  test('campo de senha tem botão Mostrar senha com nome', async () => {
    await comApp(<Login />);
    expect(screen.getByRole('button', { name: 'Mostrar senha' })).toBeTruthy();
  });

  test('cabeçalho: botão Ajuda e botão Voltar têm nome, e o título é cabeçalho', async () => {
    await render(
      <SafeAreaProvider initialMetrics={METRICAS}>
        <Cabecalho navigation={{ goBack: jest.fn() }} route={{ name: 'livro/[id]' }} options={{ title: 'Detalhes' }} back={{}} />
      </SafeAreaProvider>,
    );
    expect(screen.getByRole('button', { name: 'Ajuda' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Voltar' })).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Detalhes' })).toBeTruthy();
  });

  test('cadastro: indicador de etapa é anunciado como "Etapa 1 de 7"', async () => {
    await comApp(<DadosPessoais />);
    expect(screen.getByLabelText('Etapa 1 de 7')).toBeTruthy();
  });

  test('controle de tempo de empréstimo é ajustável e tem botões Diminuir e Aumentar', async () => {
    await comApp(<Recebimento />);
    expect(screen.getByRole('adjustable', { name: 'Tempo de empréstimo' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Diminuir Tempo de empréstimo' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Aumentar Tempo de empréstimo' })).toBeTruthy();
  });

  test('suporte: interruptor de voz foi removido e não há botão "Ouvir"', async () => {
    await comApp(<Suporte />);
    expect(screen.queryByRole('switch')).toBeNull();
    expect(screen.queryByText(/Ouvir/)).toBeNull();
    expect(screen.getByText('Leitura contínua pelo TalkBack')).toBeTruthy();
    expect(botoesSemNome()).toHaveLength(0);
  });
});

describe('capas e sinopses (acessibilidade)', () => {
  test('toda capa tem texto alternativo como imagem', async () => {
    const amostra = livros.slice(0, 6);
    await render(<View>{amostra.map((l) => <CapaLivro key={l.id} livro={l} />)}</View>);
    const imagens = screen.getAllByRole('image');
    expect(imagens).toHaveLength(amostra.length);
    amostra.forEach((l) => {
      expect(screen.getByLabelText(altCapa(l))).toBeTruthy();
    });
  });

  test('capa dentro de cartão clicável não é lida separadamente, mas o cartão tem nome', async () => {
    await comApp(<CartaoLivro livro={livros[0]} prefixoTeste="teste" />);
    expect(screen.getByRole('button', { name: `${livros[0].titulo}, de ${livros[0].autor}` })).toBeTruthy();
    expect(screen.queryByRole('image')).toBeNull();
  });

  test('detalhes do livro: capa com alt e sinopse em bloco de texto, fora de imagem', async () => {
    mockParams = { id: 'dom-casmurro' };
    await comApp(<DetalhesLivro />);
    expect(screen.getByRole('image', { name: /Capa do livro Dom Casmurro, de Machado de Assis/ })).toBeTruthy();
    const sinopse = screen.getByTestId('detalhes_sinopse');
    expect(sinopse.props.children).toBe(livros[0].sinopse);
    expect(screen.queryByRole('image', { name: /sinopse/i })).toBeNull();
  });

  test('nota do livro é lida como texto com número e avaliações', async () => {
    mockParams = { id: 'dom-casmurro' };
    await comApp(<DetalhesLivro />);
    expect(screen.getByLabelText('Nota 4,6 de 5, 128 avaliações')).toBeTruthy();
  });
});

describe('Home (acessibilidade)', () => {
  test('todos os botões da Home têm nome, e os cartões dizem o título do livro', async () => {
    await comApp(<Home />);
    expect(botoesSemNome()).toHaveLength(0);
    expect(screen.getAllByRole('button', { name: /^Emprestar / }).length).toBeGreaterThan(0);
  });
});

describe('regras do código (acessibilidade)', () => {
  const src = path.join(__dirname, '..', '..', 'src');
  const arquivos = [];
  (function percorrer(dir) {
    fs.readdirSync(dir).forEach((nome) => {
      const caminho = path.join(dir, nome);
      if (fs.statSync(caminho).isDirectory()) percorrer(caminho);
      else if (/\.js$/.test(nome)) arquivos.push(caminho);
    });
  })(src);

  test('não há leitura em voz alta própria (expo-speech)', () => {
    const achados = arquivos.filter((f) => /expo-speech|Speech\./.test(fs.readFileSync(f, 'utf8')));
    expect(achados).toEqual([]);
  });

  test('não há emoji em telas e componentes (ícones desenhados no lugar)', () => {
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    const achados = arquivos.filter((f) => emoji.test(fs.readFileSync(f, 'utf8')));
    expect(achados).toEqual([]);
  });

  test('nenhum texto exibido ao usuário usa referência espacial ("acima", "abaixo", "ao lado")', () => {
    // Procura apenas textos entre aspas simples (textos da interface), ignorando comentários.
    const espacial = /'[^']*\b(acima|abaixo|ao lado)\b[^']*'/i;
    const achados = arquivos.filter((f) =>
      fs.readFileSync(f, 'utf8').split('\n').some((linha) => !/^\s*\/\//.test(linha) && espacial.test(linha)),
    );
    expect(achados.map((f) => path.basename(f))).toEqual([]);
  });

  test('nenhuma imagem (<Image>) é usada para sinopses', () => {
    const achados = arquivos.filter((f) => /sinopse/i.test(fs.readFileSync(f, 'utf8')) && /<Image\b/.test(fs.readFileSync(f, 'utf8')));
    expect(achados).toEqual([]);
  });
});
