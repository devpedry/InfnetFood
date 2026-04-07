import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CartItemCard({ item, onDecrease, onIncrease, theme }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>
        <Text style={[styles.price, { color: theme.primary }]}>
          R$ {(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>

      <Text style={[styles.subtext, { color: theme.subtext }]}>
        R$ {item.price.toFixed(2)} cada
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.qtyButton, { backgroundColor: theme.danger }]}
          onPress={onDecrease}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>

        <Text style={[styles.quantity, { color: theme.text }]}>{item.quantity}</Text>

        <TouchableOpacity
          style={[styles.qtyButton, { backgroundColor: theme.success }]}
          onPress={onIncrease}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  subtext: {
    marginTop: 4,
  },
  price: {
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  quantity: {
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: '700',
  },
});