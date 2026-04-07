import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { useThemeApp } from '../context/ThemeContext';

export default function RestaurantDetailScreen({ route }) {
  const { restaurant } = route.params;
  const { theme } = useThemeApp();

  const handleOpenMap = async () => {
    const query = encodeURIComponent(`${restaurant.name}, ${restaurant.address}`);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;

    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert('Atenção', 'Não foi possível abrir o mapa.');
      return;
    }

    Linking.openURL(url);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.name, { color: theme.text }]}>{restaurant.name}</Text>
        <Text style={[styles.label, { color: theme.text }]}>Endereco</Text>
        <Text style={[styles.value, { color: theme.subtext }]}>{restaurant.address}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Exemplo do cardápio</Text>
        <Text style={[styles.value, { color: theme.subtext }]}>{restaurant.menuItem}</Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={handleOpenMap}
        >
          <Text style={styles.buttonText}>Ver no mapa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 18,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontWeight: '700',
    marginTop: 8,
  },
  value: {
    marginTop: 6,
    lineHeight: 20,
  },
  button: {
    marginTop: 22,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});