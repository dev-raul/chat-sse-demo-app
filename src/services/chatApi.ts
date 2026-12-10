import { GATEWAY_URL } from '../config/env';
import { ChatMessage } from '../types/chat';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${GATEWAY_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!res.ok) {
    throw new Error(`Gateway respondeu ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const chatApi = {
  listMessages(conversationId: string) {
    return request<ChatMessage[]>(
      `/conversations/${encodeURIComponent(conversationId)}/messages`,
    );
  },

  sendMessage(conversationId: string, content: string, author: string) {
    return request<ChatMessage>(
      `/conversations/${encodeURIComponent(conversationId)}/messages`,
      { method: 'POST', body: JSON.stringify({ content, author }) },
    );
  },
};
