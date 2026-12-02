// Cadastro – Etapa 4: Preferências de Recebimento
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import Ajustavel from '../../components/Ajustavel';
import Botao from '../../components/Botao';
import CaixaSelecao from '../../components/CaixaSelecao';
import { Aviso, Cartao, Etapas, Tela, Titulo } from '../../components/Layout';
import Seletor from '../../components/Seletor';
import { diasDaSemana, temposEmprestimo } from '../../dados/opcoes';
import { useApp } from '../../estado/AppContext';
import { anunciar } from '../../util/acessibilidade';

export default function CadastroRecebimento() {
  const router = useRouter();
  const { editando } = useLocalSearchParams();
  const { rascunho, atualizarRascunho } = useApp();
  const [rec, setRec] = useState(rascunho.recebimento);
  const [erro, setErro] = useState('');

  // "Físicos" e "apenas digitais" se excluem: marcar um desmarca o outro.
  function alternarFisicos() {
    const fisicos = !rec.fisicos;
    setRec((r) => ({ ...r, fisicos, apenasDigitais: fisicos ? false : r.apenasDigitais }));
    if (fisicos && rec.apenasDigitais) anunciar('Prefiro apenas livros digitais foi desmarcado');
  }
  function alternarDigitais() {
    const apenasDigitais = !rec.apenasDigitais;
    setRec((r) => ({ ...r, apenasDigitais, fisicos: apenasDigitais ? false : r.fisicos }));
    if (apenasDigitais && rec.fisicos) anunciar('Quero receber livros físicos foi desmarcado');
  }

  function proximo() {
    if (!rec.fisicos && !rec.apenasDigitais) {
      setErro('Escolha se quer receber livros físicos ou apenas digitais.');
      return;
    }
    setErro('');
    atualizarRascunho({ recebimento: rec });
    if (editando) router.back();
    else router.push('/cadastro/regras');
  }

  return (
    <Tela testID="tela_cadastro_recebimento">
      <Etapas atual={4} />
      <Titulo>Como receber os livros</Titulo>
      <Cartao>
        <CaixaSelecao rotulo="Quero receber livros físicos" marcado={rec.fisicos} aoAlternar={alternarFisicos} testID="cadastro_fisicos" />
        <CaixaSelecao rotulo="Prefiro apenas livros digitais" marcado={rec.apenasDigitais} aoAlternar={alternarDigitais} testID="cadastro_apenas_digitais" />
        {!rec.apenasDigitais && (
          <Seletor
            rotulo="Melhor dia para recebimento"
            valor={rec.dia}
            opcoes={diasDaSemana}
            aoEscolher={(dia) => setRec((r) => ({ ...r, dia }))}
            testID="cadastro_dia"
          />
        )}
        <Ajustavel
          rotulo="Tempo de empréstimo"
          opcoes={temposEmprestimo.map((t) => t.rotulo)}
          indice={rec.tempoIndice}
          aoMudar={(tempoIndice) => setRec((r) => ({ ...r, tempoIndice }))}
          testID="cadastro_tempo"
        />
      </Cartao>
      <Aviso tipo="erro" texto={erro} testID="cadastro_recebimento_erro" />
      <Botao titulo={editando ? 'Salvar e voltar' : 'Próximo'} onPress={proximo} testID="cadastro_recebimento_proximo" />
    </Tela>
  );
}
