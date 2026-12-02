// Menu inferior com 4 abas: Home, Minha Biblioteca, Clube Literário e Perfil.
import { Redirect, Tabs } from 'expo-router';
import { Text } from 'react-native';

import Cabecalho from '../../components/Cabecalho';
import Icone from '../../components/Icone';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';

function aba(titulo, icone, testID) {
  return {
    title: titulo,
    // Rótulo em até 2 linhas, para "Minha Biblioteca" não ser cortado.
    tabBarLabel: ({ color }) => (
      <Text style={{ color, fontSize: 12, fontWeight: '600', textAlign: 'center' }} numberOfLines={2}>
        {titulo}
      </Text>
    ),
    tabBarIcon: ({ color }) => <Icone nome={icone} cor={color} tamanho={26} />,
    tabBarButtonTestID: testID,
    tabBarAccessibilityLabel: titulo,
  };
}

export default function LayoutAbas() {
  const { carregado, usuario } = useApp();
  // Sem conta entrada, as abas não aparecem: o app volta ao login.
  if (carregado && !usuario) return <Redirect href="/login" />;
  return (
    <Tabs
      screenOptions={{
        header: (props) => <Cabecalho {...props} />,
        tabBarActiveTintColor: cores.azulPrimario,
        tabBarInactiveTintColor: cores.textoSecundario,
        tabBarItemStyle: { paddingHorizontal: 0 },
        tabBarStyle: { minHeight: 72 },
        sceneStyle: { backgroundColor: cores.fundoClaro },
      }}
    >
      <Tabs.Screen name="home" options={aba('Home', 'home', 'aba_home')} />
      <Tabs.Screen name="biblioteca" options={aba('Minha Biblioteca', 'local-library', 'aba_biblioteca')} />
      <Tabs.Screen name="clube" options={aba('Clube Literário', 'groups', 'aba_clube')} />
      <Tabs.Screen name="perfil" options={aba('Perfil', 'person', 'aba_perfil')} />
    </Tabs>
  );
}
