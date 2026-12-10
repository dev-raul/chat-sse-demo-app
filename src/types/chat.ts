export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: MessageRole;
  author: string;
  content: string;
  createdAt: string;
  /** true enquanto a resposta do assistente ainda está chegando pelo SSE */
  streaming?: boolean;
}

export type ConnectionStatus =
  | 'connecting'
  | 'open'
  | 'reconnecting'
  | 'closed';

/** Eventos emitidos pelo gateway, campo `event:` do SSE. */
export type ChatEventType =
  | 'message.created'
  | 'assistant.delta'
  | 'assistant.done'
  | 'assistant.error'
  | 'heartbeat';

export interface MessageCreatedPayload {
  conversationId: string;
  message: ChatMessage;
}

export interface AssistantDeltaPayload {
  conversationId: string;
  messageId: string;
  delta: string;
}

export interface AssistantErrorPayload {
  conversationId: string;
  messageId: string;
  error: string;
}
