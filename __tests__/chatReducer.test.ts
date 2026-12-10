import { chatReducer } from '../src/hooks/chatReducer';
import { ChatMessage } from '../src/types/chat';

const user: ChatMessage = {
  id: 'u1',
  conversationId: 'c',
  role: 'user',
  author: 'app',
  content: 'oi',
  createdAt: '2026-01-01T00:00:00.000Z',
};

test('acumula deltas e finaliza com assistant.done', () => {
  let state = chatReducer([], { type: 'upsert', message: user });
  state = chatReducer(state, {
    type: 'delta',
    conversationId: 'c',
    messageId: 'a1',
    delta: 'Olá',
  });
  state = chatReducer(state, {
    type: 'delta',
    conversationId: 'c',
    messageId: 'a1',
    delta: ' mundo',
  });
  expect(state[1]).toMatchObject({ content: 'Olá mundo', streaming: true });

  state = chatReducer(state, {
    type: 'upsert',
    message: { ...user, id: 'a1', role: 'assistant', content: 'Olá mundo' },
  });
  expect(state).toHaveLength(2);
  expect(state[1].streaming).toBe(false);
});

test('não duplica a mensagem que chega pelo POST e pelo SSE', () => {
  let state = chatReducer([], { type: 'upsert', message: user });
  state = chatReducer(state, { type: 'upsert', message: user });
  expect(state).toHaveLength(1);
});

test('histórico preserva resposta ainda em streaming', () => {
  let state = chatReducer([], {
    type: 'delta',
    conversationId: 'c',
    messageId: 'a1',
    delta: 'x',
  });
  state = chatReducer(state, { type: 'history', messages: [user] });
  expect(state.map(m => m.id)).toEqual(['u1', 'a1']);
});
