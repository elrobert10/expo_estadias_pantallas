import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';
import { colors, radius, shadows } from '../theme/design';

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
      <View style={styles.content}>
        <View style={styles.heroCard}>
          <Text style={styles.title}>Resumen de pago</Text>
          <Text style={styles.subtitle}>Revisa los datos antes de cerrar el pedido.</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{cart.length}</Text>
              <Text style={styles.summaryLabel}>items</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>${total}</Text>
              <Text style={styles.summaryLabel}>total</Text>
            </View>
          </View>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Listo para cobrar</Text>
          <Text style={styles.noteText}>Esta vista puede representar el paso final del kiosco, sin integrar pagos reales por ahora.</Text>
        </View>

        <View style={{ marginTop: 14 }}>
          <PrimaryButton title="Confirmar pedido" onPress={confirm} disabled={cart.length === 0} />
        </View>
        <View style={{ marginTop: 8 }}>
          <PrimaryButton title="Volver al carrito" onPress={() => navigate('Cart')} style={{ backgroundColor: '#eee2d4' }} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  title: { fontSize: 20, fontWeight: '900', color: colors.text },
  subtitle: { marginTop: 6, color: colors.muted, lineHeight: 20 },
  summaryRow: { flexDirection: 'row', marginTop: 16 },
  summaryItem: {
    flex: 1,
    backgroundColor: colors.surfaceStrong,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
  },
  summaryValue: { color: colors.brandDark, fontSize: 20, fontWeight: '900' },
  summaryLabel: { marginTop: 4, color: colors.muted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  noteCard: {
    marginTop: 14,
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  noteTitle: { fontWeight: '900', color: colors.text },
  noteText: { marginTop: 6, color: colors.muted, lineHeight: 20 },
});
