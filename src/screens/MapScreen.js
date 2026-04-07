import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { restaurants } from '../data/mockData';
import { useThemeApp } from '../context/ThemeContext';
import RestaurantCard from '../components/RestaurantCard';

export default function MapScreen({ navigation }) { // mapa sim., verif troca posteriormente
  const { theme } = useThemeApp();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Mapa Simulado - Centro do Rio de Janeiro
      </Text>

      <View
        style={[
          styles.mapMock,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <View style={styles.streetHorizontalOne} />
        <View style={styles.streetHorizontalTwo} />
        <View style={styles.streetVerticalOne} />
        <View style={styles.streetVerticalTwo} />
        <View style={styles.streetVerticalThree} />

        <Text style={[styles.regionLabel, { color: theme.subtext }]}>
          Centro do Rio
        </Text>

        {restaurants.map((restaurant, index) => (
          <TouchableOpacity
            key={restaurant.id}
            style={[
              styles.marker,
              {
                top: restaurant.top,
                left: restaurant.left,
                backgroundColor: theme.primary,
              },
            ]}
            onPress={() =>
              navigation.navigate('Detalhes do Restaurante', { restaurant })
            }
          >
            <Text style={styles.markerText}>{index + 1}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.legendBox}>
        <Text style={[styles.legendTitle, { color: theme.text }]}>
          Restaurantes disponíveis
        </Text>

        {restaurants.map((restaurant, index) => (
          <Text key={restaurant.id} style={[styles.legendItem, { color: theme.subtext }]}>
            {index + 1}. {restaurant.name}
          </Text>
        ))}
      </View>

      <View style={styles.listBox}>
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            item={restaurant}
            theme={theme}
            onPress={() =>
              navigation.navigate('Detalhes do Restaurante', { restaurant })
            }
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    padding: 16,
    paddingBottom: 10,
  },
  mapMock: {
    marginHorizontal: 16,
    height: 320,
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },

  streetHorizontalOne: {
    position: 'absolute',
    top: '28%',
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: '#d9d9d9',
  },
  streetHorizontalTwo: {
    position: 'absolute',
    top: '62%',
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: '#d9d9d9',
  },
  streetVerticalOne: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '22%',
    width: 16,
    backgroundColor: '#d9d9d9',
  },
  streetVerticalTwo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '48%',
    width: 16,
    backgroundColor: '#d9d9d9',
  },
  streetVerticalThree: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '73%',
    width: 16,
    backgroundColor: '#d9d9d9',
  },

  regionLabel: {
    position: 'absolute',
    top: 12,
    left: 12,
    fontSize: 13,
    fontWeight: '700',
  },

  marker: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  markerText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },

  legendBox: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  legendItem: {
    marginBottom: 4,
  },

  listBox: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});