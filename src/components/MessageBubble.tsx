import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ChatMessage } from '../types/chat';

export function MessageBubble({ message }: { message: ChatMessage }) {
  const mine = message.role === 'user';
  return (
    <View style={[styles.row, mine ? styles.rowMine : styles.rowOther]}>
      <View style={[styles.bubble, mine ? styles.mine : styles.other]}>
        <Text style={mine ? styles.textMine : styles.textOther}>
          {message.content}
          {message.streaming ? ' ▍' : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginVertical: 4, paddingHorizontal: 12 },
  rowMine: { justifyContent: 'flex-end' },
  rowOther: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  mine: { backgroundColor: '#2563eb', borderBottomRightRadius: 4 },
  other: { backgroundColor: '#e5e7eb', borderBottomLeftRadius: 4 },
  textMine: { color: '#ffffff', fontSize: 16 },
  textOther: { color: '#111827', fontSize: 16 },
});
