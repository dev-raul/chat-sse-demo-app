import React, { useEffect, useRef } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CONVERSATION_ID } from '../config/env';
import { useChat } from '../hooks/useChat';
import { ChatInput } from '../components/ChatInput';
import { ConnectionBadge } from '../components/ConnectionBadge';
import { MessageBubble } from '../components/MessageBubble';

export function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { messages, status, error, send } = useChat(CONVERSATION_ID, 'app');
  const list = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length) list.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.title}>Chat SSE</Text>
        <ConnectionBadge status={status} />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        ref={list}
        style={styles.flex}
        contentContainerStyle={styles.list}
        data={messages}
        keyExtractor={m => m.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>Envie a primeira mensagem.</Text>
        }
      />
      <View style={{ paddingBottom: insets.bottom }}>
        <ChatInput onSend={send} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#f9fafb' },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d1d5db',
  },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  error: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    paddingHorizontal: 16,
    paddingVertical: 6,
    fontSize: 12,
  },
  list: { paddingVertical: 8 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 32 },
});
