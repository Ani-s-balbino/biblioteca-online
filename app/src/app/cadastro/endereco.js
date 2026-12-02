// Cadastro – Etapa 2: Endereço
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import Botao from '../../components/Botao';
import Campo from '../../components/Campo';
import { Aviso, Cartao, Etapas, Tela, Titulo } from '../../components/Layout';
import Seletor from '../../components/Seletor';
import { servicos } from '../../config';
import { estados, nomesEstados } from '../../dados/opcoes';
import { useApp } from '../../estado/AppContext';
import { anunciar } from '../../util/acessibilidade';
import { formatarCep, somenteNumeros } from '../../util/formatos';

const opcoesEstado = estados.map((uf) => ({ valor: uf, rotulo: `${nomesEstados[uf]} (${uf})` }));

export default function CadastroEndereco() {
  const router = useRouter();
  const { editando } = useLocalSearchParams();
  const { rascunho, atualizarRascunho } = useApp();
  const [end, setEnd] = useState(rascunho.endereco);
  const [erros, setErros] = useState({});
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [avisoCep, setAvisoCep] = useState('');
  // Lista de cidades do estado escolhido (guarda a sigla para saber de qual estado é).
  const [listaCidades, setListaCidades] = useState({ uf: '', nomes: [], erro: false });
  const carregandoCidades = !!end.estado && listaCidades.uf !== end.estado;
  const semInternet = listaCidades.erro && listaCidades.uf === end.estado;
  const cidades = listaCidades.uf === end.estado ? listaCidades.nomes : [];

  const mudar = (campo) => (valor) => setEnd((e) => ({ ...e, [campo]: valor }));

  // Busca o endereço pelo CEP quando os 8 números são digitados.
  async function aoMudarCep(texto) {
    const cep = formatarCep(texto);
    setEnd((e) => ({ ...e, cep }));
    if (somenteNumeros(cep).length !== 8) return;
    setBuscandoCep(true);
    setAvisoCep('');
    try {
      const resp = await fetch(servicos.cep(somenteNumeros(cep)));
      const dados = await resp.json();
      if (dados.erro) {
        setAvisoCep('CEP não encontrado. Preencha o endereço manualmente.');
      } else {
        setEnd((e) => ({ ...e, rua: dados.logradouro || e.rua, estado: dados.uf || e.estado, cidade: dados.localidade || e.cidade }));
        setAvisoCep(`Endereço encontrado: ${dados.logradouro ? `${dados.logradouro}, ` : ''}${dados.localidade} – ${dados.uf}. Confira os campos.`);
      }
    } catch {
      setAvisoCep('Não foi possível buscar o CEP agora. Preencha o endereço manualmente.');
    } finally {
      setBuscandoCep(false);
    }
  }

  // Carrega as cidades quando o estado muda.
  useEffect(() => {
    if (!end.estado) return;
    let cancelado = false;
    const uf = end.estado;
    fetch(servicos.cidades(uf))
      .then((r) => r.json())
      .then((lista) => {
        if (!cancelado) setListaCidades({ uf, nomes: lista.map((c) => c.nome), erro: false });
      })
      .catch(() => {
        if (!cancelado) setListaCidades({ uf, nomes: [], erro: true });
      });
    return () => { cancelado = true; };
  }, [end.estado]);

  function aoEscolherEstado(uf) {
    setEnd((e) => ({ ...e, estado: uf, cidade: uf === e.estado ? e.cidade : '' }));
  }

  function proximo() {
    const e = {};
    if (somenteNumeros(end.cep).length !== 8) e.cep = 'Digite um CEP com 8 números.';
    if (!end.rua.trim()) e.rua = 'Digite o nome da rua.';
    if (!end.numero.trim()) e.numero = 'Digite o número. Se não houver, escreva S/N.';
    if (!end.estado) e.estado = 'Escolha o estado.';
    if (!end.cidade.trim()) e.cidade = 'Escolha a cidade.';
    setErros(e);
    if (Object.keys(e).length) {
      anunciar(`Corrija: ${Object.values(e).join(' ')}`);
      return;
    }
    atualizarRascunho({ endereco: end });
    if (editando) router.back();
    else router.push('/cadastro/generos');
  }

  // Mantém a cidade já escolhida na lista, mesmo antes de carregar.
  const opcoesCidade = end.cidade && !cidades.includes(end.cidade) ? [end.cidade, ...cidades] : cidades;

  return (
    <Tela testID="tela_cadastro_endereco">
      <Etapas atual={2} />
      <Titulo>Endereço</Titulo>
      <Cartao>
        <Campo
          rotulo="CEP"
          valor={end.cep}
          aoMudar={aoMudarCep}
          placeholder="Digite seu CEP"
          erro={erros.cep}
          keyboardType="number-pad"
          autoComplete="postal-code"
          maxLength={9}
          dica="Com 8 números, o endereço é preenchido automaticamente"
          testID="cadastro_cep"
        />
        {buscandoCep && <Aviso tipo="info" texto="Buscando endereço pelo CEP..." />}
        <Aviso tipo="info" texto={avisoCep} testID="cadastro_cep_aviso" />
        <Campo rotulo="Rua" valor={end.rua} aoMudar={mudar('rua')} placeholder="Nome da rua" erro={erros.rua} autoComplete="street-address" testID="cadastro_rua" />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Campo rotulo="Número" valor={end.numero} aoMudar={mudar('numero')} placeholder="Nº" erro={erros.numero} style={{ flex: 1 }} testID="cadastro_numero" />
          <Campo rotulo="Complemento" valor={end.complemento} aoMudar={mudar('complemento')} placeholder="Apto, bloco" style={{ flex: 1.4 }} testID="cadastro_complemento" />
        </View>
        <Seletor
          rotulo="Estado"
          valor={end.estado}
          opcoes={opcoesEstado}
          aoEscolher={aoEscolherEstado}
          erro={erros.estado}
          testID="cadastro_estado"
        />
        {semInternet ? (
          <Campo rotulo="Cidade" valor={end.cidade} aoMudar={mudar('cidade')} placeholder="Digite sua cidade" erro={erros.cidade} testID="cadastro_cidade" />
        ) : (
          <Seletor
            rotulo="Cidade"
            valor={end.cidade}
            opcoes={opcoesCidade}
            aoEscolher={mudar('cidade')}
            placeholder={end.estado ? 'Selecione' : 'Escolha o estado primeiro'}
            desativado={!end.estado}
            carregando={carregandoCidades}
            erro={erros.cidade}
            testID="cadastro_cidade"
          />
        )}
      </Cartao>
      <Botao titulo={editando ? 'Salvar e voltar' : 'Próximo'} onPress={proximo} testID="cadastro_endereco_proximo" />
    </Tela>
  );
}
