// Cadastro – Etapa 6: Confirmação de Dados
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import Icone from '../../components/Icone';
import { Etapas, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { temposEmprestimo } from '../../dados/opcoes';
import { useApp } from '../../estado/AppContext';
import { cores, TOQUE_MINIMO } from '../../tema';

function Resumo({ rotulo, valor, rota, testID }) {
  const router = useRouter();
  return (
    <View style={styles.caixa}>
      <View style={{ flex: 1 }} accessible accessibilityLabel={`${rotulo}: ${valor}`} testID={`${testID}_valor`}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        <Text style={styles.valor}>{valor}</Text>
      </View>
      <Pressable
        onPress={() => router.push(`${rota}?editando=1`)}
        accessibilityRole="button"
        accessibilityLabel={`Editar ${rotulo}`}
        testID={`${testID}_editar`}
        style={styles.editar}
      >
        <Icone nome="edit" cor={cores.azulPrimario} />
      </Pressable>
    </View>
  );
}

export default function CadastroConfirmacao() {
  const router = useRouter();
  const { rascunho: r, criarConta } = useApp();
  const e = r.endereco;
  const endereco = `${e.rua}, ${e.numero}${e.complemento ? `, ${e.complemento}` : ''} – ${e.cidade}/${e.estado}, CEP ${e.cep}`;
  const rec = r.recebimento;
  const recebimento = [
    rec.apenasDigitais ? 'Apenas livros digitais' : 'Livros físicos',
    !rec.apenasDigitais && `entrega no dia: ${rec.dia}`,
    `tempo de empréstimo: ${temposEmprestimo[rec.tempoIndice].rotulo}`,
  ].filter(Boolean).join('; ');
  const generos = [...r.generos, ...r.especiais].join(', ') || 'Nenhum';

  function confirmar() {
    criarConta();
    router.push('/cadastro/sucesso');
  }

  return (
    <Tela testID="tela_cadastro_confirmacao">
      <Etapas atual={6} />
      <Titulo>Confira seus dados</Titulo>
      <Paragrafo secundario>Use os botões Editar para corrigir alguma informação.</Paragrafo>
      <Resumo rotulo="Nome" valor={r.nome} rota="/cadastro/dados" testID="confirmacao_nome" />
      <Resumo rotulo="E-mail" valor={r.email} rota="/cadastro/dados" testID="confirmacao_email" />
      <Resumo rotulo="Endereço" valor={endereco} rota="/cadastro/endereco" testID="confirmacao_endereco" />
      <Resumo rotulo="Gêneros" valor={generos} rota="/cadastro/generos" testID="confirmacao_generos" />
      <Resumo rotulo="Recebimento" valor={recebimento} rota="/cadastro/recebimento" testID="confirmacao_recebimento" />
      <Botao titulo="Confirmar Cadastro" variante="sucesso" onPress={confirmar} testID="cadastro_confirmar" />
    </Tela>
  );
}

const styles = StyleSheet.create({
  caixa: {
    flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: cores.branco,
    borderWidth: 2, borderColor: cores.bordaClara, borderRadius: 10, paddingLeft: 14, paddingVertical: 8,
  },
  rotulo: { fontSize: 14, fontWeight: '700', color: cores.textoSecundario },
  valor: { fontSize: 17, color: cores.textoPrincipal, lineHeight: 24 },
  editar: { width: TOQUE_MINIMO, height: TOQUE_MINIMO, alignItems: 'center', justifyContent: 'center' },
});
