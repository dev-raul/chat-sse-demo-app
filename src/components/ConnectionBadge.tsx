import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ConnectionStatus } from '../types/chat';

const LABEL: Record<ConnectionStatus, string> = {
  connecting: 'Conectando…',
  open: 'Conectado via SSE',
  reconnecting: 'Reconectando…',
  closed: 'Desconectado',
};

const COLOR: Record<ConnectionStatus, string> = {
  connecting: '#f59e0b',
  open: '#16a34a',
  reconnecting: '#f59e0b',
  closed: '#dc2626',
};

export function ConnectionBadge({ status }: { status: ConnectionStatus }) {
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: COLOR[status] }]} />
      <Text style={styles.label}>{LABEL[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  label: { fontSize: 12, color: '#4b5563' },
});
