import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';
import { useThemeApp } from '../context/ThemeContext';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const { theme } = useThemeApp();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => { // feedback  simples pra quando o usuario add algo no carrinho
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>{product.name}</Text>
        <Text style={[styles.description, { color: theme.subtext }]}>{product.description}</Text>
        <Text style={[styles.price, { color: theme.primary }]}>
          R$ {product.price.toFixed(2)}
        </Text>

        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={[styles.qtyButton, { backgroundColor: theme.danger }]}
            onPress={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={[styles.quantityText, { color: theme.text }]}>{quantity}</Text>

          <TouchableOpacity
            style={[styles.qtyButton, { backgroundColor: theme.success }]}
            onPress={() => setQuantity((prev) => prev + 1)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: added ? theme.success : theme.primary },
          ]}
          onPress={handleAddToCart}
        >
          <Text style={styles.buttonText}>
            {added ? 'Adicionado ao carrinho' : 'Adicionar ao carrinho'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: theme.primary }]}
          onPress={() => navigation.navigate('MainTabs', { screen: 'Carrinho' })}
        >
          <Text style={[styles.secondaryButtonText, { color: theme.primary }]}>
            Ir para o carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: {
    width: '100%',
    height: 240,
  },
  card: {
    flex: 1,
    marginTop: -12,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderWidth: 1,
    padding: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    marginBottom: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  qtyButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  quantityText: {
    marginHorizontal: 18,
    fontSize: 18,
    fontWeight: '700',
  },
  button: {
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontWeight: '700',
  },
});