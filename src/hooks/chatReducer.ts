import { ChatMessage } from '../types/chat';

export type ChatAction =
  | { type: 'history'; messages: ChatMessage[] }
  | { type: 'upsert'; message: ChatMessage }
  | {
      type: 'delta';
      conversationId: string;
      messageId: string;
      delta: string;
    }
  | { type: 'remove'; messageId: string };

/** Insere ou substitui pelo id, mantendo a ordem de chegada. */
function upsert(list: ChatMessage[], message: ChatMessage): ChatMessage[] {
  const index = list.findIndex(m => m.id === message.id);
  if (index === -1) return [...list, message];
  const next = [...list];
  next[index] = message;
  return next;
}

export function chatReducer(
  state: ChatMessage[],
  action: ChatAction,
): ChatMessage[] {
  switch (action.type) {
    case 'history': {
      // Mantém respostas que ainda estão chegando e não estão no histórico.
      const streaming = state.filter(
        m => m.streaming && !action.messages.some(h => h.id === m.id),
      );
      return [...action.messages, ...streaming];
    }
    case 'upsert':
      return upsert(state, { ...action.message, streaming: false });
    case 'delta': {
      const current = state.find(m => m.id === action.messageId);
      return upsert(state, {
        id: action.messageId,
        conversationId: action.conversationId,
        role: 'assistant',
        author: 'assistant',
        createdAt: current?.createdAt ?? new Date().toISOString(),
        content: (current?.content ?? '') + action.delta,
        streaming: true,
      });
    }
    case 'remove':
      return state.filter(m => m.id !== action.messageId);
  }
}
