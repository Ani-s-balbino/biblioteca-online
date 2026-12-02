// Estado do aplicativo. Tudo fica salvo no próprio celular (AsyncStorage),
// porque o protótipo ainda não tem servidor.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { contaDeTeste, emailServicoIndisponivel } from '../config';
import { clubes, respostasAutomaticas } from '../dados/clubes';
import { livros, resenhasIniciais } from '../dados/livros';
import { temposEmprestimo } from '../dados/opcoes';
import { somarDias } from '../util/formatos';

const CHAVE = 'biblioteca-online:estado:v1';

// Livros em braile também são físicos: saem do mesmo estoque e são devolvidos ao mesmo estoque.
export const ehFisico = (formato) => formato === 'fisico' || formato === 'braile';

const usuarioDeTeste = {
  id: 'u-teste',
  nome: 'Usuário de Teste',
  email: contaDeTeste.email,
  senha: contaDeTeste.senha,
  endereco: { cep: '01310-100', rua: 'Avenida Paulista', numero: '1000', complemento: '', estado: 'SP', cidade: 'São Paulo' },
  generos: ['Romance', 'Mistério', 'Clássicos'],
  especiais: ['Acessibilidade'],
  recebimento: { fisicos: true, apenasDigitais: false, braile: false, dia: 'Sábado', tempoIndice: 1 },
  foto: null,
  aceitouTermos: true,
};

function estadoInicial() {
  const mensagens = {};
  clubes.forEach((c) => { mensagens[c.id] = c.mensagens; });
  const estoque = {};
  livros.forEach((l) => { estoque[l.id] = l.exemplares; });
  return {
    usuarios: [usuarioDeTeste],
    sessaoId: null,
    porUsuario: { [usuarioDeTeste.id]: dadosVazios() },
    resenhas: resenhasIniciais,
    mensagens,
    chatSuporte: {},
    estoque,
  };
}

function dadosVazios() {
  return { emprestimos: [], lista: [], clubes: [], pedidosSuporte: [] };
}

export const rascunhoVazio = {
  nome: '', email: '', senha: '',
  endereco: { cep: '', rua: '', numero: '', complemento: '', estado: '', cidade: '' },
  generos: [], especiais: [],
  recebimento: { fisicos: false, apenasDigitais: false, braile: false, dia: 'Sábado', tempoIndice: 1 },
};

const Contexto = createContext(null);

export function AppProvider({ children }) {
  const [estado, setEstado] = useState(null);
  const [rascunho, setRascunho] = useState(rascunhoVazio);
  const timers = useRef([]);

  // Carrega os dados salvos ao abrir o aplicativo.
  useEffect(() => {
    (async () => {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setEstado(salvo ? { ...estadoInicial(), ...JSON.parse(salvo) } : estadoInicial());
      } catch {
        setEstado(estadoInicial());
      }
    })();
    const pendentes = timers.current;
    return () => pendentes.forEach(clearTimeout);
  }, []);

  // Salva sempre que algo muda.
  useEffect(() => {
    if (estado) AsyncStorage.setItem(CHAVE, JSON.stringify(estado)).catch(() => {});
  }, [estado]);

  const usuario = estado?.usuarios.find((u) => u.id === estado.sessaoId) || null;
  const meus = (usuario && estado.porUsuario[usuario.id]) || dadosVazios();

  const atualizarMeus = useCallback((fn) => {
    setEstado((e) => {
      const id = e.sessaoId;
      if (!id) return e;
      const atual = e.porUsuario[id] || dadosVazios();
      return { ...e, porUsuario: { ...e.porUsuario, [id]: fn(atual, e) } };
    });
  }, []);

  // ---------- Conta ----------
  const entrar = useCallback(async (email, senha) => {
    // Simula a espera de um servidor.
    await new Promise((r) => setTimeout(r, 600));
    if (!estado) return 'indisponivel'; // dados ainda não carregados do armazenamento
    const emailLimpo = email.trim().toLowerCase();
    if (emailLimpo === emailServicoIndisponivel) return 'indisponivel';
    const encontrado = estado.usuarios.find((u) => u.email.toLowerCase() === emailLimpo && u.senha === senha);
    if (!encontrado) return 'invalido';
    setEstado((e) => ({ ...e, sessaoId: encontrado.id }));
    return 'ok';
  }, [estado]);

  const sair = useCallback(() => setEstado((e) => ({ ...e, sessaoId: null })), []);

  const emailEmUso = useCallback(
    (email, ignorarId) => estado.usuarios.some((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.id !== ignorarId),
    [estado],
  );

  const criarConta = useCallback(() => {
    const novo = {
      ...rascunho,
      id: `u-${Date.now()}`,
      email: rascunho.email.trim(),
      nome: rascunho.nome.trim(),
      foto: null,
      aceitouTermos: true,
    };
    setEstado((e) => ({
      ...e,
      usuarios: [...e.usuarios, novo],
      porUsuario: { ...e.porUsuario, [novo.id]: dadosVazios() },
      sessaoId: novo.id,
    }));
    return novo;
  }, [rascunho]);

  const atualizarUsuario = useCallback((mudancas) => {
    setEstado((e) => ({
      ...e,
      usuarios: e.usuarios.map((u) => (u.id === e.sessaoId ? { ...u, ...mudancas } : u)),
    }));
  }, []);

  const atualizarRascunho = useCallback((mudancas) => setRascunho((r) => ({ ...r, ...mudancas })), []);
  const limparRascunho = useCallback(() => setRascunho(rascunhoVazio), []);

  // ---------- Livros ----------
  const prazoEmDias = temposEmprestimo[usuario?.recebimento?.tempoIndice ?? 1]?.dias ?? 14;

  const emprestar = useCallback((livroId, formato) => {
    const agora = new Date();
    const emprestimo = {
      id: `e-${Date.now()}`,
      livroId,
      formato,
      data: agora.toISOString(),
      prazo: somarDias(agora, prazoEmDias).toISOString(),
      devolvidoEm: null,
    };
    atualizarMeus((m) => ({ ...m, emprestimos: [emprestimo, ...m.emprestimos] }));
    if (ehFisico(formato)) {
      setEstado((e) => ({ ...e, estoque: { ...e.estoque, [livroId]: Math.max(0, (e.estoque[livroId] ?? 0) - 1) } }));
    }
    return emprestimo;
  }, [atualizarMeus, prazoEmDias]);

  const devolver = useCallback((emprestimoId) => {
    atualizarMeus((m) => ({
      ...m,
      emprestimos: m.emprestimos.map((x) => (x.id === emprestimoId ? { ...x, devolvidoEm: new Date().toISOString() } : x)),
    }));
    setEstado((e) => {
      const emp = (e.porUsuario[e.sessaoId]?.emprestimos || []).find((x) => x.id === emprestimoId);
      if (!emp || !ehFisico(emp.formato)) return e;
      return { ...e, estoque: { ...e.estoque, [emp.livroId]: (e.estoque[emp.livroId] ?? 0) + 1 } };
    });
  }, [atualizarMeus]);

  const estaNaLista = useCallback((livroId) => meus.lista.includes(livroId), [meus]);

  const alternarLista = useCallback((livroId) => {
    const vaiAdicionar = !meus.lista.includes(livroId);
    atualizarMeus((m) => ({
      ...m,
      lista: m.lista.includes(livroId) ? m.lista.filter((x) => x !== livroId) : [livroId, ...m.lista],
    }));
    return vaiAdicionar;
  }, [atualizarMeus, meus]);

  const emprestimoAtivo = useCallback(
    (livroId) => meus.emprestimos.find((x) => x.livroId === livroId && !x.devolvidoEm),
    [meus],
  );

  const adicionarResenha = useCallback((livroId, nota, texto) => {
    const nova = {
      id: `r-${Date.now()}`,
      autor: usuario?.nome || 'Você',
      usuarioId: usuario?.id,
      nota,
      texto: texto.trim(),
      data: new Date().toISOString(),
    };
    setEstado((e) => ({ ...e, resenhas: { ...e.resenhas, [livroId]: [nova, ...(e.resenhas[livroId] || [])] } }));
  }, [usuario]);

  const minhasResenhas = useMemo(() => {
    if (!estado || !usuario) return [];
    const lista = [];
    Object.entries(estado.resenhas).forEach(([livroId, rs]) => {
      rs.filter((r) => r.usuarioId === usuario.id).forEach((r) => lista.push({ ...r, livroId }));
    });
    return lista;
  }, [estado, usuario]);

  // ---------- Clubes ----------
  const participaDo = useCallback((clubeId) => meus.clubes.includes(clubeId), [meus]);
  const participar = useCallback((clubeId) => atualizarMeus((m) => ({ ...m, clubes: [...new Set([...m.clubes, clubeId])] })), [atualizarMeus]);
  const sairDoClube = useCallback((clubeId) => atualizarMeus((m) => ({ ...m, clubes: m.clubes.filter((c) => c !== clubeId) })), [atualizarMeus]);

  // Envia uma mensagem e agenda uma resposta simulada.
  // aoResponder recebe a mensagem nova, para a tela anunciar.
  const enviarMensagem = useCallback((destino, texto, aoResponder) => {
    const { tipo, id } = destino; // tipo: 'clube' ou 'suporte'
    const minha = { id: `m-${Date.now()}`, autor: usuario?.nome || 'Você', texto: texto.trim(), minha: true };
    const chaveLista = tipo === 'clube' ? 'mensagens' : 'chatSuporte';
    const chave = tipo === 'clube' ? id : usuario?.id;
    const adicionar = (msg) => setEstado((e) => ({
      ...e,
      [chaveLista]: { ...e[chaveLista], [chave]: [...(e[chaveLista][chave] || []), msg] },
    }));
    adicionar(minha);

    let autor = 'Atendente Bia';
    let resposta = 'Recebi sua mensagem. Em instantes um especialista vai continuar o atendimento por aqui.';
    if (tipo === 'clube') {
      const clube = clubes.find((c) => c.id === id);
      autor = clube.membros[Math.floor(Math.random() * clube.membros.length)];
      resposta = respostasAutomaticas[Math.floor(Math.random() * respostasAutomaticas.length)];
    }
    const t = setTimeout(() => {
      const msg = { id: `m-${Date.now()}`, autor, texto: resposta, minha: false };
      adicionar(msg);
      aoResponder?.(msg);
    }, 2500);
    timers.current.push(t);
  }, [usuario]);

  // ---------- Suporte ----------
  const registrarPedidoSuporte = useCallback((tipo, mensagem) => {
    const protocolo = `AC-${String(Date.now()).slice(-6)}`;
    atualizarMeus((m) => ({ ...m, pedidosSuporte: [{ protocolo, tipo, mensagem, data: new Date().toISOString() }, ...m.pedidosSuporte] }));
    return protocolo;
  }, [atualizarMeus]);

  const valor = {
    carregado: !!estado,
    estado,
    usuario,
    meus,
    rascunho, atualizarRascunho, limparRascunho,
    entrar, sair, emailEmUso, criarConta, atualizarUsuario,
    prazoEmDias, emprestar, devolver, estaNaLista, alternarLista, emprestimoAtivo,
    adicionarResenha, minhasResenhas,
    participaDo, participar, sairDoClube, enviarMensagem,
    registrarPedidoSuporte,
  };

  // Só mostra as telas depois de carregar os dados salvos (evita telas lerem estado vazio).
  if (!estado) return null;
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useApp() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useApp precisa estar dentro de AppProvider');
  return ctx;
}
