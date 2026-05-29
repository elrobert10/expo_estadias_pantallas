import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useOrder } from '../context/OrderContext';

export default function CartFab({ onPress }) {
  const { cartCount } = useOrder();
  if (!onPress) onPress = () => {};

  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Text style={styles.icon}>🛒</Text>
      {cartCount > 0 && (
        <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', right: 18, bottom: 28, backgroundColor: '#21ba45', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  icon: { color: '#000', fontSize: 20 },
  badge: { position: 'absolute', top: -6, right: -6, backgroundColor: '#fff', width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#e6e6e6' },
  badgeText: { color: '#000', fontWeight: '700', fontSize: 12 }
});
