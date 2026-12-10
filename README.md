# chat-sse-demo-app

App React Native (CLI puro, **sem Expo**) que conversa com o
[chat-sse-gateway](https://github.com/dev-raul/chat-sse-gateway) e recebe as mensagens por
**Server-Sent Events**.

## Como rodar

1. Suba o gateway (`npm run start:dev` no `chat-sse-gateway`, porta 3000).
2. Instale as dependências e rode o Metro:

```bash
npm install
npm start
```

3. Em outro terminal, Android ou iOS:

```bash
npm run android
```

```bash
bundle install && cd ios && bundle exec pod install && cd .. && npm run ios
```

O endereço do gateway fica em `src/config/env.ts`: `10.0.2.2:3000` no emulador
Android e `localhost:3000` no simulador iOS. Em aparelho físico, troque pelo IP
da sua máquina na rede. HTTP sem TLS já é liberado em debug (Android) e para
rede local (iOS, `NSAllowsLocalNetworking`).

## Como o SSE funciona aqui

O React Native não tem `EventSource` nativo e o `fetch` dele não entrega o corpo
como stream. Por isso o app usa o
[`react-native-sse`](https://github.com/binaryminds/react-native-sse), que lê o
stream sobre `XMLHttpRequest` e reconecta sozinho quando a conexão cai.

Fluxo de uma mensagem:

1. O app envia `POST /conversations/demo/messages`.
2. O gateway publica `message.created` no stream.
3. A resposta do assistente chega em vários `assistant.delta` (token a token) e
   fecha com `assistant.done`, que traz o texto completo.

Como o gateway não reenvia eventos perdidos, o app busca o histórico
(`GET /messages`) a cada vez que o SSE (re)conecta.

## Estrutura

```
src/
├── config/env.ts            URL do gateway e id da conversa
├── types/chat.ts            tipos das mensagens e dos eventos SSE
├── services/chatApi.ts      chamadas HTTP (histórico, envio)
├── services/chatStream.ts   conexão SSE e parse dos eventos
├── hooks/chatReducer.ts     estado das mensagens (deltas, upsert, histórico)
├── hooks/useChat.ts         liga API + stream ao estado
├── components/              MessageBubble, ChatInput, ConnectionBadge
└── screens/ChatScreen.tsx   tela do chat
```

## Testes

```bash
npm test
npm run lint
```
