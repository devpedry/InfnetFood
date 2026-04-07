import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { useThemeApp } from '../context/ThemeContext';

export default function OrdersScreen() {
  const { orders } = useCart();
  const { theme } = useThemeApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.id, { color: theme.text }]}>{item.id}</Text>
            <Text style={[styles.info, { color: theme.subtext }]}>
              Itens: {item.itemsCount}
            </Text>
            <Text style={[styles.info, { color: theme.subtext }]}>
              Total: R$ {item.total.toFixed(2)}
            </Text>
            <Text style={[styles.status, { color: theme.success }]}>
              Status: {item.status}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: {
    padding: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  id: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  info: {
    marginBottom: 4,
  },
  status: {
    marginTop: 8,
    fontWeight: '700',
  },
});