// Primeira rota: decide se abre o Login ou a Home.
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useApp } from '../estado/AppContext';
import { cores } from '../tema';

export default function Inicio() {
  const { carregado, usuario } = useApp();
  if (!carregado) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundoClaro }}>
        <ActivityIndicator size="large" color={cores.azulPrimario} accessibilityLabel="Carregando" />
      </View>
    );
  }
  return <Redirect href={usuario ? '/home' : '/login'} />;
}
