import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { useThemeApp } from '../context/ThemeContext';

export default function ProductsScreen({ route, navigation }) {
  const { category } = route.params;
  const { theme } = useThemeApp();

  const filteredProducts = products.filter((item) => item.categoryId === category.id);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            theme={theme}
            onPress={() => navigation.navigate('Detalhes do Produto', { product: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
});