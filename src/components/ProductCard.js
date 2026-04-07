import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';

export default function ProductCard({ item, onPress, theme }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
      onPress={onPress}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>
        <Text style={[styles.description, { color: theme.subtext }]}>{item.description}</Text>
        <Text style={[styles.price, { color: theme.primary }]}>
          R$ {item.price.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 170,
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  description: {
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
});