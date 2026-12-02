// Cadastro – Etapa 5: Regras de Empréstimo
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import Botao from '../../components/Botao';
import Icone from '../../components/Icone';
import { Cartao, Etapas, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { cores } from '../../tema';

export default function CadastroRegras() {
  const router = useRouter();
  return (
    <Tela testID="tela_cadastro_regras">
      <Etapas atual={5} />
      <Titulo>Regras de empréstimo</Titulo>
      <Cartao>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
          <Icone nome="menu-book" tamanho={36} cor={cores.azulPrimario} />
          <Paragrafo style={{ flex: 1 }} testID="cadastro_regras_texto">
            Os livros emprestados devem ser bem cuidados e devolvidos no estado em que foram recebidos.
            Caso contrário, poderá haver restrições futuras.
          </Paragrafo>
        </View>
      </Cartao>
      <Botao
        titulo="Próximo"
        onPress={() => router.push('/termos?origem=cadastro')}
        dica="Abre os Termos e Políticas"
        testID="cadastro_regras_proximo"
      />
    </Tela>
  );
}
