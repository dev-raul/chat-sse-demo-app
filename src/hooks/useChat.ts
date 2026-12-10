import { useCallback, useEffect, useReducer, useState } from 'react';
import { chatApi } from '../services/chatApi';
import { openChatStream } from '../services/chatStream';
import { ConnectionStatus } from '../types/chat';
import { chatReducer } from './chatReducer';

export function useChat(conversationId: string, author: string) {
  const [messages, dispatch] = useReducer(chatReducer, []);
  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const close = openChatStream(conversationId, {
      onOpen: () => {
        setStatus('open');
        setError(null);
        // O gateway não reenvia eventos perdidos: a cada (re)conexão,
        // ressincroniza pelo histórico.
        chatApi
          .listMessages(conversationId)
          .then(history => dispatch({ type: 'history', messages: history }))
          .catch(e => setError(String(e.message ?? e)));
      },
      onError: message => {
        setStatus('reconnecting');
        setError(message);
      },
      onMessageCreated: ({ message }) => dispatch({ type: 'upsert', message }),
      onAssistantDelta: p => dispatch({ type: 'delta', ...p }),
      onAssistantDone: ({ message }) => dispatch({ type: 'upsert', message }),
      onAssistantError: p => {
        dispatch({ type: 'remove', messageId: p.messageId });
        setError(p.error);
      },
    });
    return () => {
      close();
      setStatus('closed');
    };
  }, [conversationId]);

  const send = useCallback(
    async (content: string) => {
      const text = content.trim();
      if (!text) return;
      try {
        const message = await chatApi.sendMessage(conversationId, text, author);
        dispatch({ type: 'upsert', message });
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    },
    [conversationId, author],
  );

  return { messages, status, error, send };
}
