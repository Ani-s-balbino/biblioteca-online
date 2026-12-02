// Tela de Suporte para Pessoas com Deficiência
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import Botao from '../components/Botao';
import Campo from '../components/Campo';
import Icone from '../components/Icone';
import { Aviso, Cartao, Tela, Titulo } from '../components/Layout';
import Seletor from '../components/Seletor';
import { contatos } from '../config';
import { tiposAtendimento } from '../dados/opcoes';
import { useApp } from '../estado/AppContext';
import { cores, TOQUE_MINIMO } from '../tema';
import { anunciar } from '../util/acessibilidade';

// O aplicativo não tem voz própria: a leitura é feita pelo TalkBack do aparelho.
const GESTOS = [
  ['Deslizar um dedo para a direita ou esquerda', 'vai para o próximo item ou para o anterior.'],
  ['Tocar duas vezes', 'ativa o item em foco (botão, caixa de seleção, campo).'],
  ['Deslizar para cima ou para baixo, em um controle ajustável', 'muda o valor, como no Tempo de empréstimo.'],
  ['Navegar por títulos', 'no menu de leitura do TalkBack, escolha "Títulos" para pular entre as seções da tela.'],
  ['Botão Ajuda', 'fica no canto superior direito de todas as telas.'],
  ['Menu inferior', 'tem as abas Home, Minha Biblioteca, Clube Literário e Perfil.'],
];

export default function Suporte() {
  const { usuario, registrarPedidoSuporte } = useApp();
  const [explicacao, setExplicacao] = useState(false);
  const [tipo, setTipo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erros, setErros] = useState({});
  const [protocolo, setProtocolo] = useState('');
  const [erroLink, setErroLink] = useState('');

  async function abrir(url) {
    setErroLink('');
    try { await Linking.openURL(url); } catch { setErroLink('Não foi possível abrir este contato no aparelho.'); }
  }

  function solicitar() {
    const e = {};
    if (!tipo) e.tipo = 'Escolha o tipo de atendimento.';
    if (mensagem.trim().length < 5) e.mensagem = 'Descreva do que você precisa.';
    setErros(e);
    if (Object.keys(e).length) { anunciar(Object.values(e).join(' ')); return; }
    if (!usuario) {
      setErros({ mensagem: 'Entre na sua conta para enviar o pedido. Enquanto isso, use o WhatsApp ou o telefone de suporte de acessibilidade.' });
      return;
    }
    const p = registrarPedidoSuporte(tipo, mensagem);
    setProtocolo(`Pedido enviado. Protocolo ${p}. A equipe de acessibilidade vai responder pelo seu e-mail em até 1 dia útil.`);
    setMensagem('');
    setTipo('');
  }

  return (
    <Tela testID="tela_suporte">
      <Cartao>
        <View style={styles.opcao}>
          <Icone nome="record-voice-over" tamanho={30} cor={cores.azulPrimario} />
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>Leitura contínua pelo TalkBack</Text>
            <Text style={styles.texto}>
              Para ouvir um livro ou a sinopse inteira sem tocar em cada item, use a leitura contínua do TalkBack.
              Ela fica nas configurações de acessibilidade do aparelho; o nome da opção pode variar conforme a versão do TalkBack.
            </Text>
          </View>
        </View>
      </Cartao>

      <Cartao>
        <View style={styles.opcao}>
          <Icone nome="support-agent" tamanho={30} cor={cores.azulPrimario} />
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>Contato com suporte especializado</Text>
            <Text style={styles.texto}>WhatsApp e telefone dedicados à acessibilidade.</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Botao titulo="WhatsApp" rotulo="WhatsApp do suporte de acessibilidade" variante="contorno" icone="whatsapp" pequeno style={{ flex: 1 }}
            onPress={() => abrir(`https://wa.me/${contatos.whatsappAcessibilidade}`)} testID="suporte_whatsapp" />
          <Botao titulo="Telefone" rotulo={`Ligar para o suporte de acessibilidade, ${contatos.telefoneAcessibilidadeExibicao}`} variante="contorno" icone="phone" pequeno style={{ flex: 1 }}
            onPress={() => abrir(`tel:${contatos.telefoneAcessibilidade}`)} testID="suporte_telefone" />
        </View>
        <Aviso tipo="erro" texto={erroLink} />
      </Cartao>

      <Cartao>
        <View style={styles.opcao}>
          <Icone nome="accessibility" tamanho={30} cor={cores.azulPrimario} />
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>Recursos de acessibilidade</Text>
            <Text style={styles.texto}>Como navegar com leitor de tela e atalhos disponíveis.</Text>
          </View>
        </View>
        <Botao
          titulo={explicacao ? 'Ocultar explicação' : 'Ver explicação'}
          variante="contorno" pequeno
          estado={{ expanded: explicacao }}
          onPress={() => setExplicacao(!explicacao)}
          testID="suporte_ver_explicacao"
        />
        {explicacao && (
          <View style={{ gap: 10 }} testID="suporte_explicacao">
            {GESTOS.map(([g, d]) => (
              <Text key={g} style={styles.gesto}><Text style={{ fontWeight: '700' }}>{g}:</Text> {d}</Text>
            ))}
          </View>
        )}
      </Cartao>

      <Titulo>Pedir suporte</Titulo>
      <Cartao>
        <Seletor rotulo="Tipo de atendimento" valor={tipo} opcoes={tiposAtendimento} aoEscolher={setTipo} erro={erros.tipo} testID="suporte_tipo" />
        <Campo rotulo="Mensagem" valor={mensagem} aoMudar={setMensagem} placeholder="Descreva do que você precisa" multiline erro={erros.mensagem} testID="suporte_mensagem" />
      </Cartao>
      <Aviso tipo="sucesso" texto={protocolo} testID="suporte_protocolo" />
      <Botao titulo="Solicitar suporte" variante="sucesso" onPress={solicitar} testID="suporte_solicitar" />
    </Tela>
  );
}

const styles = StyleSheet.create({
  opcao: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: TOQUE_MINIMO },
  titulo: { fontSize: 17, fontWeight: '700', color: cores.textoPrincipal },
  texto: { fontSize: 15, color: cores.textoSecundario, lineHeight: 21 },
  gesto: { fontSize: 16, color: cores.textoPrincipal, lineHeight: 23 },
});
