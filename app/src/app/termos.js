// Tela de Termos e Políticas
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import Botao from '../components/Botao';
import CaixaSelecao from '../components/CaixaSelecao';
import { Aviso, Cartao, Tela, Titulo } from '../components/Layout';
import { termos } from '../dados/termos';
import { cores } from '../tema';
import { anunciar } from '../util/acessibilidade';

const MIN = 14;
const MAX = 28;

export default function Termos() {
  const router = useRouter();
  const { origem } = useLocalSearchParams();
  const noCadastro = origem === 'cadastro';
  const [tamanho, setTamanho] = useState(17);
  const [aceito, setAceito] = useState(false);
  const [erro, setErro] = useState('');

  function mudarFonte(delta) {
    const novo = Math.max(MIN, Math.min(MAX, tamanho + delta));
    setTamanho(novo);
    anunciar(`Tamanho da fonte: ${novo}`);
  }

  function aceitar() {
    if (!aceito) {
      setErro('Marque a caixa "Li e aceito os Termos e Políticas" para continuar.');
      return;
    }
    setErro('');
    router.push('/cadastro/confirmacao');
  }

  return (
    <Tela testID="tela_termos">
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Botao
          titulo="A−  Diminuir fonte" rotulo="Diminuir fonte" variante="contorno" pequeno
          onPress={() => mudarFonte(-2)} desativado={tamanho <= MIN} style={{ flex: 1 }} testID="termos_diminuir_fonte"
        />
        <Botao
          titulo="A+  Aumentar fonte" rotulo="Aumentar fonte" variante="contorno" pequeno
          onPress={() => mudarFonte(2)} desativado={tamanho >= MAX} style={{ flex: 1 }} testID="termos_aumentar_fonte"
        />
      </View>
      <Cartao testID="termos_texto">
        {termos.map((t) => (
          <View key={t.titulo} style={{ gap: 4 }}>
            <Titulo style={{ fontSize: tamanho + 1 }}>{t.titulo}</Titulo>
            <Text style={{ fontSize: tamanho, lineHeight: tamanho * 1.5, color: cores.textoPrincipal }}>{t.texto}</Text>
          </View>
        ))}
      </Cartao>
      {noCadastro ? (
        <>
          <CaixaSelecao
            rotulo="Li e aceito os Termos e Políticas"
            marcado={aceito}
            aoAlternar={() => { setAceito(!aceito); setErro(''); }}
            testID="termos_aceito"
          />
          <Aviso tipo="erro" texto={erro} testID="termos_erro" />
          <Botao titulo="Aceitar e continuar" onPress={aceitar} testID="termos_aceitar" />
        </>
      ) : (
        <>
          <Aviso tipo="sucesso" texto="Você já aceitou estes Termos e Políticas no cadastro." anunciarAoMostrar={false} />
          <Botao titulo="Voltar" variante="contorno" onPress={() => router.back()} testID="termos_voltar" />
        </>
      )}
    </Tela>
  );
}
