import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useThemeApp } from '../context/ThemeContext';
import { fetchAddressByCep } from '../services/cepService';
import { sendLocalOrderNotification } from '../services/notificationService';

export default function CheckoutScreen({ navigation }) {
  const { cartItems, total, placeOrder } = useCart();
  const { theme } = useThemeApp();

  const [cep, setCep] = useState('');
  const [address, setAddress] = useState('');
  const [number, setNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);

  const paymentOptions = ['Pix', 'Cartão', 'Dinheiro'];

  const handleSearchCep = async () => {
    try {
      setLoadingCep(true);
      const data = await fetchAddressByCep(cep);
      setAddress(`${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`);
    } catch (error) {
      Alert.alert('CEP', error.message);
    } finally {
      setLoadingCep(false);
    }
  };

  const handleConfirmOrder = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione itens antes de finalizar.');
      return;
    }

    if (!cep.trim() || !address.trim() || !number.trim() || !paymentMethod.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios.');
      return;
    }

    const order = placeOrder({
      fullAddress: `${address}, nº ${number}`,
      paymentMethod,
    });

    const notificationSent = await sendLocalOrderNotification(order.id);

    if (!notificationSent) {
      console.log('Notificação não exibida no ambiente atual.');
    }

    Alert.alert(
      'Pedido confirmado',
      `Seu pedido ${order.id} foi criado com sucesso.`,
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('MainTabs', { screen: 'Pedidos' }),
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Checkout</Text>

      <Text style={[styles.total, { color: theme.primary }]}>
        Total do pedido: R$ {total.toFixed(2)}
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="CEP"
        placeholderTextColor={theme.subtext}
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={[styles.secondaryButton, { borderColor: theme.primary }]}
        onPress={handleSearchCep}
      >
        {loadingCep ? (
          <ActivityIndicator color={theme.primary} />
        ) : (
          <Text style={[styles.secondaryButtonText, { color: theme.primary }]}>
            Buscar endereco pelo CEP
          </Text>
        )}
      </TouchableOpacity>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Endereço"
        placeholderTextColor={theme.subtext}
        value={address}
        onChangeText={setAddress}
      />

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Número"
        placeholderTextColor={theme.subtext}
        value={number}
        onChangeText={setNumber}
      />

      <Text style={[styles.label, { color: theme.text }]}>Forma de pagamento</Text>

      <View style={styles.paymentRow}>
        {paymentOptions.map((option) => {
          const selected = paymentMethod === option;

          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.paymentButton,
                {
                  backgroundColor: selected ? theme.primary : theme.card,
                  borderColor: selected ? theme.primary : theme.border,
                },
              ]}
              onPress={() => setPaymentMethod(option)}
            >
              <Text
                style={[
                  styles.paymentText,
                  { color: selected ? '#ffffff' : theme.text },
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={handleConfirmOrder}
      >
        <Text style={styles.buttonText}>Confirmar pedido</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 18,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  secondaryButton: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: {
    fontWeight: '700',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 10,
  },
  paymentRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  paymentButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  paymentText: {
    fontWeight: '700',
  },
  button: {
    marginTop: 8,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});