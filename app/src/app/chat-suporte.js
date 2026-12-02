// Chat ao vivo com o suporte (respostas simuladas)
import Chat from '../components/Chat';
import { Paragrafo, Tela } from '../components/Layout';
import { contatos } from '../config';
import { useApp } from '../estado/AppContext';

export default function ChatSuporte() {
  const { estado, usuario, enviarMensagem } = useApp();
  const mensagens = (usuario && estado.chatSuporte[usuario.id]) || [];
  return (
    <Tela testID="tela_chat_suporte">
      <Paragrafo secundario>{contatos.horarioChat}. Escreva sua dúvida e uma pessoa da equipe responde aqui.</Paragrafo>
      <Chat
        mensagens={mensagens}
        aoEnviar={(texto, aoResponder) => enviarMensagem({ tipo: 'suporte' }, texto, aoResponder)}
        prefixoTeste="suporte_chat"
        vazio="Nenhuma mensagem ainda. Como podemos ajudar?"
      />
    </Tela>
  );
}
