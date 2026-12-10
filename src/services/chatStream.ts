import EventSource from 'react-native-sse';
import { GATEWAY_URL } from '../config/env';
import {
  AssistantDeltaPayload,
  AssistantErrorPayload,
  ChatEventType,
  MessageCreatedPayload,
} from '../types/chat';

export interface ChatStreamHandlers {
  onOpen?: () => void;
  onError?: (message: string) => void;
  onMessageCreated?: (payload: MessageCreatedPayload) => void;
  onAssistantDelta?: (payload: AssistantDeltaPayload) => void;
  onAssistantDone?: (payload: MessageCreatedPayload) => void;
  onAssistantError?: (payload: AssistantErrorPayload) => void;
}

function parse<T>(data: string | null): T | null {
  if (!data) return null;
  try {
    return JSON.parse(data) as T;
  } catch {
    return null;
  }
}

/**
 * Abre o canal SSE da conversa. O React Native não tem EventSource nativo nem
 * expõe o corpo do fetch como stream, por isso o react-native-sse (sobre XHR).
 * Reconecta sozinho a cada `pollingInterval` ms quando a conexão cai.
 */
export function openChatStream(
  conversationId: string,
  handlers: ChatStreamHandlers,
): () => void {
  const es = new EventSource<ChatEventType>(
    `${GATEWAY_URL}/conversations/${encodeURIComponent(conversationId)}/stream`,
    { pollingInterval: 3000 },
  );

  es.addEventListener('open', () => handlers.onOpen?.());
  es.addEventListener('error', event => {
    const message = 'message' in event ? event.message : 'timeout';
    handlers.onError?.(message);
  });
  es.addEventListener('message.created', event => {
    const payload = parse<MessageCreatedPayload>(event.data);
    if (payload) handlers.onMessageCreated?.(payload);
  });
  es.addEventListener('assistant.delta', event => {
    const payload = parse<AssistantDeltaPayload>(event.data);
    if (payload) handlers.onAssistantDelta?.(payload);
  });
  es.addEventListener('assistant.done', event => {
    const payload = parse<MessageCreatedPayload>(event.data);
    if (payload) handlers.onAssistantDone?.(payload);
  });
  es.addEventListener('assistant.error', event => {
    const payload = parse<AssistantErrorPayload>(event.data);
    if (payload) handlers.onAssistantError?.(payload);
  });

  return () => {
    es.removeAllEventListeners();
    es.close();
  };
}
