// Tela de Perfil
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import Botao, { Link } from '../../components/Botao';
import CaixaSelecao from '../../components/CaixaSelecao';
import { Cartao, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { buscarLivro, nomesFormato } from '../../dados/livros';
import { useApp } from '../../estado/AppContext';
import { cores } from '../../tema';
import { anunciar } from '../../util/acessibilidade';
import { confirmar } from '../../util/confirmar';
import { formatarData, iniciais, plural } from '../../util/formatos';

export default function Perfil() {
  const router = useRouter();
  const { usuario, meus, minhasResenhas, atualizarUsuario, sair } = useApp();
  if (!usuario) return null;
  const rec = usuario.recebimento;

  function mudarRecebimento(mudancas, mensagem) {
    atualizarUsuario({ recebimento: { ...rec, ...mudancas } });
    if (mensagem) anunciar(mensagem);
  }

  async function alterarFoto() {
    try {
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.5,
      });
      if (!resultado.canceled) {
        atualizarUsuario({ foto: resultado.assets[0].uri });
        anunciar('Foto do perfil alterada');
      }
    } catch {
      anunciar('Não foi possível abrir a galeria de fotos.');
    }
  }

  function aoSair() {
    confirmar('Sair', 'Quer mesmo sair da sua conta?', 'Sair', () => {
      sair();
      router.replace('/login');
    });
  }

  return (
    <Tela testID="tela_perfil">
      <View style={styles.topo}>
        {usuario.foto ? (
          <Image source={{ uri: usuario.foto }} style={styles.foto} accessibilityLabel="Foto do perfil" accessibilityRole="image" />
        ) : (
          <View style={styles.foto} accessible accessibilityRole="image" accessibilityLabel={`Sem foto de perfil. Iniciais ${iniciais(usuario.nome)}`}>
            <Text style={styles.iniciais}>{iniciais(usuario.nome)}</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.nome} testID="perfil_nome">{usuario.nome}</Text>
          <Text style={styles.email} testID="perfil_email">{usuario.email}</Text>
        </View>
      </View>
      <Cartao style={{ paddingVertical: 4 }}>
        <Link titulo="Alterar foto" onPress={alterarFoto} testID="perfil_alterar_foto" centralizado={false} dica="Abre a galeria de fotos" />
      </Cartao>

      <Titulo>Recebimento de livros</Titulo>
      <Cartao style={{ gap: 0 }}>
        <CaixaSelecao
          rotulo="Quero receber livros físicos"
          marcado={rec.fisicos}
          aoAlternar={() => mudarRecebimento(
            { fisicos: !rec.fisicos, apenasDigitais: !rec.fisicos ? false : rec.apenasDigitais },
            !rec.fisicos && rec.apenasDigitais ? 'Prefiro apenas livros digitais foi desmarcado' : null,
          )}
          testID="perfil_fisicos"
        />
        <CaixaSelecao
          rotulo="Prefiro apenas livros digitais"
          marcado={rec.apenasDigitais}
          aoAlternar={() => mudarRecebimento(
            { apenasDigitais: !rec.apenasDigitais, fisicos: !rec.apenasDigitais ? false : rec.fisicos },
            !rec.apenasDigitais && rec.fisicos ? 'Quero receber livros físicos foi desmarcado' : null,
          )}
          testID="perfil_apenas_digitais"
        />
        <CaixaSelecao
          rotulo="Preciso receber livros em Braille"
          marcado={rec.braile}
          aoAlternar={() => mudarRecebimento({ braile: !rec.braile })}
          testID="perfil_braile"
        />
      </Cartao>

      <Titulo>Meus empréstimos</Titulo>
      <Cartao testID="perfil_emprestimos">
        {meus.emprestimos.length === 0 && <Paragrafo secundario>Nenhum empréstimo ainda.</Paragrafo>}
        {meus.emprestimos.map((e) => {
          const livro = buscarLivro(e.livroId);
          const situacao = e.devolvidoEm ? `Devolvido em ${formatarData(e.devolvidoEm)}` : `Retirado. Devolver até ${formatarData(e.prazo)}`;
          return (
            <View key={e.id} style={styles.item} accessible accessibilityLabel={`${livro?.titulo}, ${nomesFormato[e.formato]}. ${situacao}`}>
              <Text style={styles.itemTitulo}>{livro?.titulo}</Text>
              <Text style={[styles.itemSub, !e.devolvidoEm && { color: cores.verdeAcao, fontWeight: '700' }]}>
                {nomesFormato[e.formato]} · {situacao}
              </Text>
            </View>
          );
        })}
      </Cartao>

      <Titulo>Minhas resenhas</Titulo>
      <Cartao testID="perfil_resenhas">
        {minhasResenhas.length === 0 && <Paragrafo secundario>Você ainda não escreveu resenhas.</Paragrafo>}
        {minhasResenhas.map((r) => (
          <View key={r.id} style={styles.item} accessible accessibilityLabel={`${buscarLivro(r.livroId)?.titulo}, ${r.nota} de 5 estrelas: ${r.texto}`}>
            <Text style={styles.itemTitulo}>{buscarLivro(r.livroId)?.titulo} · {plural(r.nota, 'estrela', 'estrelas')}</Text>
            <Text style={styles.itemSub}>{r.texto}</Text>
          </View>
        ))}
      </Cartao>

      <Botao titulo="Editar perfil" onPress={() => router.push('/editar-perfil')} testID="perfil_editar" />

      <Titulo>Mais opções</Titulo>
      <Cartao style={{ gap: 0 }}>
        <Link titulo="Termos e Políticas" onPress={() => router.push('/termos')} centralizado={false} testID="perfil_termos" />
        <Link titulo="Suporte para Pessoas com Deficiência" onPress={() => router.push('/suporte')} centralizado={false} testID="perfil_suporte" />
        <Link titulo="Ajuda" onPress={() => router.push('/ajuda')} centralizado={false} testID="perfil_ajuda" />
      </Cartao>

      <Botao titulo="Sair" variante="perigo" icone="logout" onPress={aoSair} testID="perfil_sair" />
    </Tela>
  );
}

const styles = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  foto: { width: 84, height: 84, borderRadius: 42, backgroundColor: cores.azulPrimario, alignItems: 'center', justifyContent: 'center' },
  iniciais: { color: cores.branco, fontSize: 30, fontWeight: '700' },
  nome: { fontSize: 21, fontWeight: '700', color: cores.textoPrincipal },
  email: { fontSize: 16, color: cores.textoSecundario },
  item: { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  itemTitulo: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal },
  itemSub: { fontSize: 15, color: cores.textoSecundario, lineHeight: 21 },
});
