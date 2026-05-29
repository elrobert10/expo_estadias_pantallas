import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';

export default function CartScreen({ navigate }) {
  const { cart, subtotal, clearCart, removeItem, updateQuantity } = useOrder();

  return (
    <View style={styles.container}>
      <Header title="Tu carrito" />
      <View style={{ padding: 16 }}>
      <Text style={styles.title}>Resumen</Text>
      <FlatList
        data={cart}
        keyExtractor={(i) => i.signature}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.dish.name}</Text>
              <Text style={{ color: '#666' }}>${item.unitPrice} x {item.quantity}</Text>
              {item.options && Object.keys(item.options).length > 0 && (
                <View style={{ marginTop: 6 }}>
                  {Object.entries(item.options).map(([gid, val]) => (
                    <Text key={gid} style={{ color: '#666', fontSize: 12 }}>{gid}: {Array.isArray(val) ? val.join(', ') : val}</Text>
                  ))}
                </View>
              )}
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.price}>${(item.unitPrice || item.dish.price) * item.quantity}</Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                <TouchableOpacity style={styles.qty} onPress={() => updateQuantity(item.signature, Math.max(1, item.quantity - 1))}><Text>-</Text></TouchableOpacity>
                <TouchableOpacity style={styles.qty} onPress={() => updateQuantity(item.signature, item.quantity + 1)}><Text>+</Text></TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => removeItem(item.signature)} style={{ marginTop: 8 }}>
                <Text style={{ color: '#d00' }}>Quitar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Text style={styles.total}>Subtotal: ${subtotal}</Text>
      <View style={{ marginTop: 12 }}>
        <PrimaryButton title="Ir a pagar" onPress={() => navigate('Checkout')} />
      </View>
      <View style={{ marginTop: 8 }}>
        <PrimaryButton title="Vaciar carrito" onPress={() => clearCart()} style={{ backgroundColor: '#fb2e23' }} />
      </View>
      <View style={{ marginTop: 8 }}>
        <PrimaryButton title="Volver al menú" onPress={() => navigate('Menu')} style={{ backgroundColor: '#f2f2f2' }} />
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  item: { padding: 10, backgroundColor: '#fafafa', marginTop: 8, borderRadius: 8, flexDirection: 'row' },
  name: { fontWeight: '600' },
  price: { fontWeight: '700', marginTop: 4 },
  total: { marginTop: 12, fontSize: 18, fontWeight: '700' },
  qty: { width: 36, height: 28, borderRadius: 6, backgroundColor: '#eee', marginLeft: 6, justifyContent: 'center', alignItems: 'center' }
});
