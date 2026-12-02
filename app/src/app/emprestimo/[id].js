// Tela de Empréstimo do Livro
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Botao from '../../components/Botao';
import Icone from '../../components/Icone';
import { Aviso, Cartao, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { CapaLivro } from '../../components/Livro';
import Seletor from '../../components/Seletor';
import { buscarLivro, nomesFormato } from '../../dados/livros';
import { temposEmprestimo } from '../../dados/opcoes';
import { ehFisico, useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { focarElemento } from '../../util/acessibilidade';
import { formatarData, plural, somarDias } from '../../util/formatos';

function Info({ rotulo, valor, cor, testID }) {
  return (
    <View style={styles.info} accessible accessibilityLabel={`${rotulo}: ${valor}`} testID={testID}>
      <Text style={styles.infoRotulo}>{rotulo}</Text>
      <Text style={[styles.infoValor, cor && { color: cor }]}>{valor}</Text>
    </View>
  );
}

export default function Emprestimo() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const livro = buscarLivro(id);
  const { usuario, estado, emprestar, emprestimoAtivo, prazoEmDias } = useApp();
  const rec = usuario?.recebimento || {};
  const estoque = estado.estoque[id] ?? 0;
  const sucessoRef = useRef(null);

  // Formatos que fazem sentido para a preferência da pessoa.
  const formatos = useMemo(() => {
    if (!livro) return [];
    let lista = livro.formatos;
    if (rec.apenasDigitais) lista = lista.filter((f) => f === 'digital' || f === 'audiobook');
    return lista;
  }, [livro, rec.apenasDigitais]);

  const formatoInicial = rec.braile && formatos.includes('braile') ? 'braile'
    : formatos.includes('fisico') && estoque > 0 && !rec.apenasDigitais ? 'fisico'
    : formatos.find((f) => f !== 'fisico') || formatos[0];
  const [formato, setFormato] = useState(formatoInicial);
  const [confirmado, setConfirmado] = useState(null);

  if (!livro) return <Tela><Paragrafo>Livro não encontrado.</Paragrafo></Tela>;

  const ativo = emprestimoAtivo(livro.id);
  const fisico = ehFisico(formato);
  const semEstoque = fisico && estoque === 0;
  const prazo = somarDias(new Date(), prazoEmDias);
  const tempo = temposEmprestimo[rec.tempoIndice ?? 1]?.rotulo;
  const disponibilidade = fisico
    ? estoque > 0 ? `${plural(estoque, 'exemplar disponível', 'exemplares disponíveis')}` : 'Nenhum exemplar disponível no momento'
    : 'Disponível';

  function confirmar() {
    const emp = emprestar(livro.id, formato);
    setConfirmado(emp);
    focarElemento(sucessoRef, 300);
  }

  if (confirmado) {
    const quando = fisico ? `chega ${rec.dia ? `no próximo dia de entrega (${rec.dia})` : 'em breve'}` : 'já está disponível no aplicativo';
    return (
      <View style={styles.sucesso} testID="tela_emprestimo_sucesso">
        <View style={styles.circulo}><Icone nome="check-circle" tamanho={56} cor={cores.verdeAcao} /></View>
        <Text ref={sucessoRef} style={styles.sucessoTitulo} accessibilityRole="header">Empréstimo confirmado!</Text>
        <Aviso tipo="sucesso" testID="emprestimo_mensagem_sucesso"
          texto={`${livro.titulo} (${nomesFormato[formato]}) ${quando}. Devolva até ${formatarData(confirmado.prazo)}.`} />
        <Botao titulo="Ver Minha Biblioteca" onPress={() => { router.dismissAll(); router.navigate('/biblioteca'); }} testID="emprestimo_ver_biblioteca" style={styles.largo} />
        <Botao titulo="Voltar para Home" variante="contorno" onPress={() => { router.dismissAll(); router.navigate('/home'); }} testID="emprestimo_voltar_home" style={styles.largo} />
      </View>
    );
  }

  return (
    <Tela testID="tela_emprestimo">
      <Cartao>
        <View style={styles.livro}>
          <CapaLivro livro={livro} largura={64} altura={92} />
          <View style={{ flex: 1 }}>
            <Titulo>{livro.titulo}</Titulo>
            <Text style={styles.autor}>{livro.autor}</Text>
          </View>
        </View>
      </Cartao>

      {ativo ? (
        <Aviso tipo="info" anunciarAoMostrar
          texto={`Você já está com este livro. Devolva até ${formatarData(ativo.prazo)} antes de pegar de novo.`} />
      ) : (
        <>
          <Cartao>
            {formatos.length > 1 ? (
              <Seletor
                rotulo="Formato"
                valor={formato}
                opcoes={formatos.map((f) => ({ valor: f, rotulo: nomesFormato[f] }))}
                aoEscolher={setFormato}
                testID="emprestimo_formato"
              />
            ) : (
              <Info rotulo="Formato" valor={nomesFormato[formato]} testID="emprestimo_formato" />
            )}
            <Info rotulo="Disponibilidade" valor={disponibilidade} cor={semEstoque ? cores.vermelhoErro : cores.verdeAcao} testID="emprestimo_disponibilidade" />
            <Info rotulo="Entrega" valor={fisico ? (rec.dia ? `${rec.dia}, no seu endereço` : 'No seu endereço') : 'Imediata, no aplicativo'} testID="emprestimo_entrega" />
            <Info rotulo="Prazo de devolução" valor={`${formatarData(prazo)} (${tempo})`} testID="emprestimo_prazo" />
          </Cartao>
          {semEstoque && <Aviso tipo="erro" texto="Não há exemplar físico disponível. Escolha outro formato ou adicione o livro à sua lista." />}
          <Botao titulo="Confirmar empréstimo" variante="sucesso" onPress={confirmar} desativado={semEstoque} testID="emprestimo_confirmar" />
        </>
      )}
    </Tela>
  );
}

const styles = StyleSheet.create({
  livro: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  autor: { fontSize: 16, color: cores.textoSecundario },
  info: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 4 },
  infoRotulo: { fontSize: 16, color: cores.textoSecundario, flexShrink: 0 },
  infoValor: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'right', flex: 1 },
  sucesso: { flex: 1, backgroundColor: cores.fundoClaro, padding: 20, alignItems: 'center', justifyContent: 'center', gap: 16 },
  circulo: { width: 104, height: 104, borderRadius: 52, backgroundColor: cores.verdeClaro, alignItems: 'center', justifyContent: 'center' },
  sucessoTitulo: { fontSize: 23, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'center' },
  largo: { alignSelf: 'stretch' },
});
