import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';
import { useThemeApp } from '../context/ThemeContext';
import CartItemCard from '../components/CartItemCard';

export default function CartScreen({ navigation }) {
  const { cartItems, changeQuantity, total } = useCart();
  const { theme } = useThemeApp();

  if (cartItems.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.emptyText, { color: theme.text }]}>Seu carrinho está vazio.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CartItemCard
            item={item}
            theme={theme}
            onDecrease={() => changeQuantity(item.id, -1)}
            onIncrease={() => changeQuantity(item.id, 1)}
          />
        )}
      />

      <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
        <Text style={[styles.total, { color: theme.text }]}>
          Total: R$ {total.toFixed(2)}
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.buttonText}>Ir para o checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: {
    padding: 16,
    paddingBottom: 120,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 16,
    borderTopWidth: 1,
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  button: {
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
});