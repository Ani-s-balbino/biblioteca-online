// Cadastro – Etapa 3: Gênero Literário Preferido
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import Botao from '../../components/Botao';
import CaixaSelecao from '../../components/CaixaSelecao';
import { Aviso, Cartao, Etapas, Paragrafo, Tela, Titulo } from '../../components/Layout';
import { categoriasEspeciais, generos } from '../../dados/opcoes';
import { useApp } from '../../estado/AppContext';

function idTeste(nome) {
  return nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
}

export default function CadastroGeneros() {
  const router = useRouter();
  const { editando } = useLocalSearchParams();
  const { rascunho, atualizarRascunho } = useApp();
  const [escolhidos, setEscolhidos] = useState(rascunho.generos);
  const [especiais, setEspeciais] = useState(rascunho.especiais);
  const [erro, setErro] = useState('');

  const alternar = (lista, setLista) => (nome) =>
    setLista(lista.includes(nome) ? lista.filter((x) => x !== nome) : [...lista, nome]);

  function proximo() {
    if (escolhidos.length === 0 && especiais.length === 0) {
      setErro('Escolha pelo menos um gênero para receber recomendações.');
      return;
    }
    setErro('');
    atualizarRascunho({ generos: escolhidos, especiais });
    if (editando) router.back();
    else router.push('/cadastro/recebimento');
  }

  return (
    <Tela testID="tela_cadastro_generos">
      <Etapas atual={3} />
      <Titulo>Gêneros preferidos</Titulo>
      <Paragrafo secundario>Marque quantos quiser. Usamos isso para recomendar livros.</Paragrafo>
      <Cartao style={{ gap: 0 }}>
        {generos.map((g) => (
          <CaixaSelecao
            key={g}
            rotulo={g}
            marcado={escolhidos.includes(g)}
            aoAlternar={() => alternar(escolhidos, setEscolhidos)(g)}
            testID={`cadastro_genero_${idTeste(g)}`}
          />
        ))}
      </Cartao>
      <Titulo>Categorias especiais</Titulo>
      <Cartao style={{ gap: 4 }}>
        {categoriasEspeciais.map((c) => (
          <CaixaSelecao
            key={c.nome}
            rotulo={c.nome}
            descricao={c.descricao}
            marcado={especiais.includes(c.nome)}
            aoAlternar={() => alternar(especiais, setEspeciais)(c.nome)}
            testID={`cadastro_especial_${idTeste(c.nome)}`}
          />
        ))}
      </Cartao>
      <Aviso tipo="erro" texto={erro} testID="cadastro_generos_erro" />
      <Botao titulo={editando ? 'Salvar e voltar' : 'Próximo'} onPress={proximo} testID="cadastro_generos_proximo" />
    </Tela>
  );
}
