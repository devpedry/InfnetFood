import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

export default function RestaurantCard({ item, onPress, theme }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
      onPress={onPress}
    >
      <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
      <Text style={[styles.address, { color: theme.subtext }]}>{item.address}</Text>
      <Text style={[styles.menu, { color: theme.primary }]}>Destaque: {item.menuItem}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  address: {
    marginBottom: 6,
  },
  menu: {
    fontWeight: '600',
  },
});