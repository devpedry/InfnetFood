import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useThemeApp } from '../context/ThemeContext';

export default function ProfileScreen() {
  const { user } = useAuth();
  const { theme } = useThemeApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Perfil</Text>

        <Text style={[styles.label, { color: theme.text }]}>Nome</Text>
        <Text style={[styles.value, { color: theme.subtext }]}>{user?.name}</Text>

        <Text style={[styles.label, { color: theme.text }]}>E-mail</Text>
        <Text style={[styles.value, { color: theme.subtext }]}>{user?.email}</Text>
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontWeight: '700',
    marginTop: 8,
  },
  value: {
    marginTop: 4,
  },
});