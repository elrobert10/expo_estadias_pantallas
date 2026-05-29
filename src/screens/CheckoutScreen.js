import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';

export default function CheckoutScreen({ navigate }) {
  const { cart, total, clearCart } = useOrder();

  const confirm = () => {
    Alert.alert('Pedido confirmado', 'Gracias por tu pedido');
    clearCart();
    navigate('Welcome');
  };

  return (
    <View style={styles.container}>
      <Header title="Pago y confirmación" />
      <View style={{ padding: 16 }}>
      <Text style={styles.title}>Resumen de pago</Text>
      <Text style={{ marginTop: 12 }}>Items: {cart.length}</Text>
      <Text style={{ marginTop: 8, fontWeight: '700' }}>Total: ${total}</Text>
      <View style={{ marginTop: 16 }}>
        <PrimaryButton title="Confirmar pedido" onPress={confirm} />
      </View>
      <View style={{ marginTop: 8 }}>
        <PrimaryButton title="Volver al carrito" onPress={() => navigate('Cart')} style={{ backgroundColor: '#f2f2f2' }} />
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700' }
});
