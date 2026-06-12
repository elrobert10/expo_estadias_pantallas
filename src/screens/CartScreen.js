import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';
import { colors, radius, shadows, spacing } from '../theme/design';

export default function CartScreen({ navigate }) {
  const { cart, subtotal, clearCart, removeItem, updateQuantity } = useOrder();

  return (
    <View style={styles.container}>
      <Header title="Tu carrito" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.title}>Resumen</Text>
          <Text style={styles.subtitle}>{cart.length} artículos en el carrito</Text>
        </View>

        {cart.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
            <Text style={styles.emptyText}>Agrega un platillo para ver aquí cantidades, opciones y totales.</Text>
            <View style={{ marginTop: 12 }}>
              <PrimaryButton title="Ir al menú" onPress={() => navigate('Menu')} />
            </View>
          </View>
        ) : (
          cart.map((item) => (
            <View key={item.signature} style={styles.item}>
              <View style={styles.itemLeft}>
                <Text style={styles.name}>{item.dish.name}</Text>
                <Text style={styles.meta}>${item.unitPrice} x {item.quantity}</Text>
                {item.options && Object.keys(item.options).length > 0 && (
                  <View style={styles.optionsBox}>
                    {Object.entries(item.options).map(([gid, val]) => (
                      <Text key={gid} style={styles.optionText}>{gid}: {Array.isArray(val) ? val.join(', ') : val}</Text>
                    ))}
                  </View>
                )}
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.price}>${item.totalPrice ?? ((item.unitPrice ?? item.dish.price) * item.quantity)}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qty} onPress={() => updateQuantity(item.signature, Math.max(1, item.quantity - 1))}><Text style={styles.qtyLabel}>-</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.qty} onPress={() => updateQuantity(item.signature, item.quantity + 1)}><Text style={styles.qtyLabel}>+</Text></TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => removeItem(item.signature)} style={styles.removeBtn}>
                  <Text style={styles.removeText}>Quitar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <View style={styles.totalCard}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>${subtotal}</Text>
          </View>
          <View style={{ marginTop: 12 }}>
            <PrimaryButton title="Ir a pagar" onPress={() => navigate('Checkout')} disabled={cart.length === 0} />
          </View>
          <View style={{ marginTop: 8 }}>
            <PrimaryButton title="Vaciar carrito" onPress={() => clearCart()} style={{ backgroundColor: '#e8d6c5' }} disabled={cart.length === 0} />
          </View>
          <View style={{ marginTop: 8 }}>
            <PrimaryButton title="Volver al menú" onPress={() => navigate('Menu')} style={{ backgroundColor: '#eee2d4' }} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 28 },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  title: { fontSize: 20, fontWeight: '900', color: colors.text },
  subtitle: { marginTop: 4, color: colors.muted },
  emptyState: {
    marginTop: 14,
    padding: 18,
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  emptyTitle: { fontWeight: '900', color: colors.text, fontSize: 16 },
  emptyText: { color: colors.muted, marginTop: 6, lineHeight: 20 },
  item: {
    marginTop: 12,
    padding: 14,
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.lg,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  itemLeft: { flex: 1, paddingRight: 12 },
  itemRight: { alignItems: 'flex-end' },
  name: { fontWeight: '900', color: colors.text, fontSize: 15 },
  meta: { color: colors.muted, marginTop: 5, fontSize: 12 },
  optionsBox: { marginTop: 8 },
  optionText: { color: colors.muted, fontSize: 12, marginBottom: 2 },
  price: { fontWeight: '900', marginTop: 4, color: colors.brandDark, fontSize: 16 },
  qtyRow: { flexDirection: 'row', marginTop: 10 },
  qty: {
    width: 36,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#f3e7d8',
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyLabel: { color: colors.text, fontWeight: '900' },
  removeBtn: { marginTop: 8 },
  removeText: { color: colors.danger, fontWeight: '800' },
  totalCard: {
    marginTop: 14,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: colors.muted, fontWeight: '700' },
  totalValue: { color: colors.text, fontSize: 18, fontWeight: '900' },
});
