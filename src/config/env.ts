import { Platform } from 'react-native';

/**
 * Endereço do chat-sse-gateway.
 * O emulador Android enxerga a máquina host em 10.0.2.2; o simulador iOS, em localhost.
 * Em aparelho físico, troque pelo IP da sua máquina na rede (ex.: http://192.168.0.10:3000).
 */
export const GATEWAY_URL = Platform.select({
  android: 'http://10.0.2.2:3000',
  default: 'http://localhost:3000',
});

export const CONVERSATION_ID = 'demo';
