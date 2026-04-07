import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { categories } from '../data/mockData';
import CategoryCard from '../components/CategoryCard';
import { useThemeApp } from '../context/ThemeContext';

export default function HomeScreen({ navigation }) {
  const { theme } = useThemeApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Categorias</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CategoryCard
            item={item}
            theme={theme}
            onPress={() => navigation.navigate('Produtos', { category: item })}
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  list: {
    padding: 8,
    paddingBottom: 20,
  },
});