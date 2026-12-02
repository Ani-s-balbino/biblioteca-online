// Layout raiz: guarda o estado do app e define a pilha de telas (Stack).
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Cabecalho from '../components/Cabecalho';
import { AppProvider } from '../estado/AppContext';
import { cores } from '../tema';

export default function LayoutRaiz() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            header: (props) => <Cabecalho {...props} />,
            contentStyle: { backgroundColor: cores.fundoClaro },
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ title: 'Biblioteca Online' }} />
          <Stack.Screen name="erro-credenciais" options={{ title: 'Erro ao entrar' }} />
          <Stack.Screen name="erro-servico" options={{ title: 'Serviço indisponível' }} />
          <Stack.Screen name="cadastro/dados" options={{ title: 'Criar conta' }} />
          <Stack.Screen name="cadastro/endereco" options={{ title: 'Criar conta' }} />
          <Stack.Screen name="cadastro/generos" options={{ title: 'Criar conta' }} />
          <Stack.Screen name="cadastro/recebimento" options={{ title: 'Criar conta' }} />
          <Stack.Screen name="cadastro/regras" options={{ title: 'Criar conta' }} />
          <Stack.Screen name="cadastro/confirmacao" options={{ title: 'Criar conta' }} />
          <Stack.Screen
            name="cadastro/sucesso"
            options={{ title: 'Cadastro concluído', headerBackVisible: false, gestureEnabled: false }}
          />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="livro/[id]" options={{ title: 'Detalhes do livro' }} />
          <Stack.Screen name="emprestimo/[id]" options={{ title: 'Empréstimo' }} />
          <Stack.Screen name="clube-detalhe/[id]" options={{ title: 'Clube Literário' }} />
          <Stack.Screen name="editar-perfil" options={{ title: 'Editar perfil' }} />
          <Stack.Screen name="termos" options={{ title: 'Termos e Políticas' }} />
          <Stack.Screen name="suporte" options={{ title: 'Suporte de acessibilidade' }} />
          <Stack.Screen name="ajuda" options={{ title: 'Ajuda' }} />
          <Stack.Screen name="chat-suporte" options={{ title: 'Chat ao vivo' }} />
          <Stack.Screen name="sobre" options={{ title: 'Sobre o aplicativo' }} />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}
